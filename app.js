import {
  SHIFTS,
  EQUIPMENT,
  CONSTRAINTS,
  MEAL_SLOTS,
  DAY_STATUSES,
  MEAL_STATUSES,
  VARIANCE_TYPES,
  IMPACTS,
  PROGRAMME_MODES,
  WORKOUT_TEMPLATES,
  DIET_TEMPLATES,
  WORKOUTS,
  MEAL_OPTIONS,
  defaultSettings,
  makeInitialState,
  makeRows,
  generatePlan,
  buildDiet,
  shoppingListFromMeals,
  weeklyReport,
  tailoredWorkout,
  mealIngredientsText,
  formatDate,
  todayIso,
  addDays,
  toIsoDate
} from './engine.mjs';

const STORAGE_KEY = 'transformation-engine-v2-4';
const app = document.querySelector('#app');
let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return makeInitialState();
    const parsed = JSON.parse(raw);
    return { ...makeInitialState(), ...parsed };
  } catch {
    return makeInitialState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setState(updater) {
  state = typeof updater === 'function' ? updater(structuredClone(state)) : updater;
  saveState();
  render();
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[ch]));
}

function optionList(options, selected, placeholder = '') {
  return options.map((option) => {
    const value = typeof option === 'string' ? option : option.value;
    const label = typeof option === 'string' ? option || placeholder : option.label;
    return `<option value="${escapeHtml(value)}" ${value === selected ? 'selected' : ''}>${escapeHtml(label)}</option>`;
  }).join('');
}

function programmeOptions() {
  return Object.entries(PROGRAMME_MODES).map(([value, item]) => ({ value, label: item.label }));
}
function templateOptions(collection) {
  return Object.entries(collection).map(([value, item]) => ({ value, label: item.label }));
}

function rowByDate(date) {
  return state.rows.find((row) => row.date === date);
}

function updateSettings(field, value) {
  setState((draft) => {
    draft.settings[field] = value;
    if (field === 'programmeMode') {
      const match = PROGRAMME_MODES[value];
      draft.settings.workoutTemplate = match.workoutTemplate;
      draft.settings.dietTemplate = match.dietTemplate;
    }
    return draft;
  });
}

function generateNewPlan() {
  setState((draft) => {
    draft.rows = makeRows(draft.settings.startDate, draft.settings.weeks);
    draft.dietEdits = {};
    draft.variances = [];
    draft.shopping = { selectedDates: draft.rows.slice(0, 7).map((row) => row.date), ticks: {}, hideChecked: false };
    draft.activeTab = 'calendar';
    return draft;
  });
}

function regenerateFutureOnly() {
  const today = todayIso();
  setState((draft) => {
    draft.rows = draft.rows.map((row) => row.date < today || row.locked ? row : { ...row, session: 'Rest / flexible', warning: '' });
    draft.activeTab = 'calendar';
    return draft;
  });
}

function updateRow(index, field, value) {
  setState((draft) => {
    draft.rows[index][field] = value;
    if (field === 'mealsMode') {
      draft.rows[index].mealsWanted = value === 'full'
        ? { breakfast: true, lunch: true, snack: true, dinner: true }
        : value === 'none'
          ? { breakfast: false, lunch: false, snack: false, dinner: false }
          : draft.rows[index].mealsWanted || { breakfast: true, lunch: true, snack: true, dinner: false };
    }
    return draft;
  });
}

function updateMealWanted(index, slot, checked) {
  setState((draft) => {
    draft.rows[index].mealsMode = 'custom';
    draft.rows[index].mealsWanted = draft.rows[index].mealsWanted || {};
    draft.rows[index].mealsWanted[slot] = checked;
    return draft;
  });
}

function updateDietDay(date, field, value) {
  setState((draft) => {
    draft.dietEdits[date] = draft.dietEdits[date] || { meals: {} };
    draft.dietEdits[date][field] = value;
    return draft;
  });
}

function updateDietMeal(date, slot, field, value) {
  setState((draft) => {
    draft.dietEdits[date] = draft.dietEdits[date] || { meals: {} };
    draft.dietEdits[date].meals = draft.dietEdits[date].meals || {};
    draft.dietEdits[date].meals[slot] = draft.dietEdits[date].meals[slot] || {};
    draft.dietEdits[date].meals[slot][field] = value;
    if (field === 'status' && value === 'completed/locked') draft.dietEdits[date].meals[slot].locked = true;
    return draft;
  });
}

function toggleShoppingDate(date, checked) {
  setState((draft) => {
    const selected = new Set(draft.shopping.selectedDates || []);
    if (checked) selected.add(date); else selected.delete(date);
    draft.shopping.selectedDates = [...selected].sort();
    return draft;
  });
}

function selectShoppingScope(scope) {
  setState((draft) => {
    if (scope === 'week') draft.shopping.selectedDates = draft.rows.slice(0, 7).map((row) => row.date);
    if (scope === 'all') draft.shopping.selectedDates = draft.rows.map((row) => row.date);
    if (scope === 'clear') draft.shopping.selectedDates = [];
    return draft;
  });
}

function toggleShoppingTick(key, checked) {
  setState((draft) => {
    draft.shopping.ticks = draft.shopping.ticks || {};
    draft.shopping.ticks[key] = checked;
    return draft;
  });
}

function addVariance() {
  setState((draft) => {
    draft.variances.push({ date: '', type: 'Other', planned: '', actual: '', impact: 'Neutral', notes: '' });
    return draft;
  });
}

function updateVariance(index, field, value) {
  setState((draft) => {
    draft.variances[index][field] = value;
    return draft;
  });
}

function copyWeeklyReport() {
  const report = weeklyReport({ ...state, rows: generatePlan(state.rows) });
  navigator.clipboard?.writeText(report.text);
  alert('Weekly report copied.');
}

function statCards(plan, diet) {
  const plannedMeals = diet.reduce((sum, day) => sum + day.meals.length, 0);
  const activeMeals = diet.reduce((sum, day) => sum + day.meals.filter((m) => m.status === 'planned').length, 0);
  const unresolved = weeklyReport({ ...state, rows: plan }).validation.issues.length;
  return `
    <section class="stats">
      <div class="stat dark"><span>Planned lifts</span><strong>${plan.filter((r) => ['Upper Push','Lower + Core','Upper Pull','Super Arms'].includes(r.session)).length}</strong></div>
      <div class="stat blue"><span>Cardio/swim</span><strong>${plan.filter((r) => r.session === 'Cardio/Swim').length}</strong></div>
      <div class="stat green"><span>Diet meals</span><strong>${activeMeals}/${plannedMeals}</strong><small>active/planned</small></div>
      <div class="stat ${unresolved ? 'amber' : 'light'}"><span>Report blockers</span><strong>${unresolved}</strong></div>
    </section>`;
}

function nav() {
  const tabs = [
    ['plan', 'Plan'], ['calendar', 'Calendar'], ['workouts', 'Workouts'], ['diet', 'Diet'], ['shopping', 'Shopping'], ['report', 'Weekly report']
  ];
  return `<nav class="tabs">${tabs.map(([id, label]) => `<button class="tab ${state.activeTab === id ? 'active' : ''}" data-action="tab" data-tab="${id}">${label}</button>`).join('')}</nav>`;
}

function planTab() {
  const mode = PROGRAMME_MODES[state.settings.programmeMode];
  return `
    <section class="panel hero-panel">
      <div>
        <p class="eyebrow">Plan setup</p>
        <h2>Generate the next live plan</h2>
        <p class="muted">Set the start date after check-in, choose the plan length, then select the programme mode. The app matches workout and diet templates automatically, but you can override them.</p>
      </div>
      <div class="grid two">
        <label>Start date<input type="date" value="${state.settings.startDate}" data-action="setting" data-field="startDate" /></label>
        <label>Plan length<select data-action="setting" data-field="weeks">${[1,2,3,4].map((w) => `<option value="${w}" ${Number(state.settings.weeks) === w ? 'selected' : ''}>${w} week${w > 1 ? 's' : ''}</option>`).join('')}</select></label>
        <label>Programme mode<select data-action="setting" data-field="programmeMode">${optionList(programmeOptions(), state.settings.programmeMode)}</select></label>
        <label>Workout template<select data-action="setting" data-field="workoutTemplate">${optionList(templateOptions(WORKOUT_TEMPLATES), state.settings.workoutTemplate)}</select></label>
        <label>Diet template<select data-action="setting" data-field="dietTemplate">${optionList(templateOptions(DIET_TEMPLATES), state.settings.dietTemplate)}</select></label>
        <div class="recommendation"><strong>Matched defaults</strong><span>${mode.label}: ${WORKOUT_TEMPLATES[mode.workoutTemplate].label} + ${DIET_TEMPLATES[mode.dietTemplate].label}</span></div>
      </div>
      <div class="actions"><button class="primary" data-action="generate">Generate new plan</button><button data-action="regenFuture">Regenerate future schedule only</button><button data-action="save">Save locally</button></div>
    </section>`;
}

function mealsControl(row, index) {
  const custom = row.mealsMode === 'custom';
  return `<div class="meal-control">
    <select data-action="row" data-index="${index}" data-field="mealsMode">
      <option value="full" ${row.mealsMode === 'full' ? 'selected' : ''}>Full diet plan</option>
      <option value="custom" ${row.mealsMode === 'custom' ? 'selected' : ''}>Select meals</option>
      <option value="none" ${row.mealsMode === 'none' ? 'selected' : ''}>No planned meals</option>
    </select>
    <div class="meal-ticks ${custom ? '' : 'dimmed'}">
      ${MEAL_SLOTS.map((slot) => `<label><input type="checkbox" data-action="mealWanted" data-index="${index}" data-slot="${slot}" ${row.mealsWanted?.[slot] ? 'checked' : ''} ${custom ? '' : 'disabled'} /> ${slot}</label>`).join('')}
    </div>
  </div>`;
}

function calendarTab(plan) {
  return `<section class="panel"><div class="section-head"><div><p class="eyebrow">Calendar</p><h2>Rota, equipment and meal generation</h2><p class="muted">The notes column has been replaced by meal selection. This drives the diet tab and shopping list.</p></div></div><div class="table-wrap"><table><thead><tr><th>Date</th><th>Shift</th><th>Equipment</th><th>Constraint</th><th>Meals to generate</th><th>Session</th></tr></thead><tbody>${plan.map((row, index) => `<tr><td><input type="date" value="${row.date}" data-action="row" data-index="${index}" data-field="date" /><small>${formatDate(row.date)}</small></td><td><select data-action="row" data-index="${index}" data-field="shift">${optionList(SHIFTS, row.shift, 'Shift')}</select></td><td><select data-action="row" data-index="${index}" data-field="equipment">${optionList(EQUIPMENT, row.equipment, 'Equipment')}</select></td><td><select data-action="row" data-index="${index}" data-field="constraint">${optionList(CONSTRAINTS, row.constraint, 'None')}</select></td><td>${mealsControl(row, index)}</td><td><span class="pill ${row.session === 'Rest / flexible' ? 'light' : 'dark'}">${row.session}</span>${row.warning ? `<small class="warning">${row.warning}</small>` : ''}</td></tr>`).join('')}</tbody></table></div></section>`;
}

function workoutsTab(plan) {
  const scheduled = plan.filter((row) => row.session && row.session !== 'Rest / flexible');
  return `<section class="panel"><p class="eyebrow">Workout template</p><h2>${WORKOUT_TEMPLATES[state.settings.workoutTemplate].label}</h2><p class="muted">${WORKOUT_TEMPLATES[state.settings.workoutTemplate].note} Workouts below are tailored to the equipment selected for each calendar date.</p><div class="workouts">${scheduled.length ? scheduled.map((row) => { const workout = tailoredWorkout(row.session, row.equipment, state.settings.workoutTemplate); return `<article class="workout-card"><div class="workout-head"><div><h3>${formatDate(row.date)} · ${row.session}</h3><p>${row.equipment || 'No equipment selected'}${row.constraint ? ` · ${row.constraint}` : ''}</p></div><span class="pill light">${row.shift || 'No shift'}</span></div><p>${workout?.purpose || ''}</p>${(workout?.exercises || []).map(([name, prescription, notes]) => `<div class="exercise"><strong>${name}</strong><span>${prescription}</span><small>${notes}</small></div>`).join('')}</article>`; }).join('') : '<p class="muted">No workouts scheduled yet. Complete the calendar tab first.</p>'}</div></section>`;
}

function recipeSelect(day, meal) {
  return `<select data-action="dietMeal" data-date="${day.date}" data-slot="${meal.slot}" data-field="recipeId">${MEAL_OPTIONS[meal.slot].map((option) => `<option value="${option.id}" ${option.id === meal.recipeId ? 'selected' : ''}>${option.label}</option>`).join('')}</select>`;
}

function mealIngredientsList(meal) {
  return Object.entries(meal.ingredients || {}).map(([key, amount]) => `<li>${escapeHtml(mealIngredientsText({ ingredients: { [key]: amount } }))}</li>`).join('');
}

function dietTab(diet) {
  return `<section class="panel"><p class="eyebrow">Diet plan</p><h2>Planned eating by date</h2><p class="muted">This tab is for planning what you intend to eat. Change individual generated meals here; completion and adherence are checked in the weekly report tab.</p><div class="diet-grid">${diet.map((day) => `<article class="day-card"><div class="day-head"><div><h3>${formatDate(day.date)}</h3><small>${day.kcal} kcal · ${day.protein}g protein</small></div></div>${day.meals.length ? day.meals.map((meal) => `<div class="meal-row planner"><div class="meal-title"><strong>${meal.slot}</strong>${recipeSelect(day, meal)}<small>${meal.kcal} kcal · ${meal.protein}g protein</small></div><ul class="ingredient-list">${mealIngredientsList(meal)}</ul></div>`).join('') : '<p class="muted">No meals planned for this date.</p>'}</article>`).join('')}</div></section>`;
}

function shoppingTab(diet) {
  const selectedDates = state.shopping.selectedDates || [];
  const items = shoppingListFromMeals(diet, selectedDates).filter((item) => !(state.shopping.hideChecked && state.shopping.ticks?.[item.key]));
  return `<section class="panel"><div class="section-head"><div><p class="eyebrow">Shopping</p><h2>Live shopping list</h2><p class="muted">Choose which dates the list should cover. Defaults to the first week of the plan. Completed/locked meals are excluded from the live list.</p></div><div class="actions"><button data-action="shopScope" data-scope="week">Full week</button><button data-action="shopScope" data-scope="all">Full plan</button><button data-action="shopScope" data-scope="clear">Clear</button></div></div><div class="date-picker">${state.rows.map((row) => `<label><input type="checkbox" data-action="shoppingDate" data-date="${row.date}" ${selectedDates.includes(row.date) ? 'checked' : ''}/> ${formatDate(row.date)}</label>`).join('')}</div><label class="inline"><input type="checkbox" data-action="hideChecked" ${state.shopping.hideChecked ? 'checked' : ''}/> Hide checked items</label><div class="shopping-list">${items.length ? items.map((item) => `<label class="shop-item"><input type="checkbox" data-action="shopTick" data-key="${item.key}" ${state.shopping.ticks?.[item.key] ? 'checked' : ''}/><span>${item.item}<small>${escapeHtml(item.detail || '')}</small></span><strong>${item.amount}</strong></label>`).join('') : '<p class="muted">No shopping items for the selected dates/meals.</p>'}</div></section>`;
}

function mealStatusOptions(selected) {
  const labels = [
    { value: 'planned', label: 'Not confirmed yet' },
    { value: 'completed/locked', label: 'Done on-plan' },
    { value: 'off-plan/flexible', label: 'Off-plan / flexible' },
    { value: 'skipped/incomplete', label: 'Skipped / incomplete' }
  ];
  return optionList(labels, selected);
}

function reportChecklists(plan, diet) {
  const workouts = plan.filter((row) => row.session && row.session !== 'Rest / flexible');
  return `<div class="report-checks"><div class="check-card"><h3>Workout adherence</h3>${workouts.length ? workouts.map((row, index) => `<div class="check-row"><label><input type="checkbox" data-action="row" data-index="${plan.indexOf(row)}" data-field="workoutDone" ${row.workoutDone ? 'checked' : ''}/> ${formatDate(row.date)} · ${row.session}</label><input placeholder="If not done, explain or record reschedule" value="${escapeHtml(row.workoutNote || '')}" data-action="row" data-index="${plan.indexOf(row)}" data-field="workoutNote" /></div>`).join('') : '<p class="muted">No workouts scheduled.</p>'}</div><div class="check-card"><h3>Diet adherence</h3>${diet.map((day) => `<div class="diet-check-day"><strong>${formatDate(day.date)}</strong>${day.meals.map((meal) => `<div class="check-row meal-check"><span>${meal.slot}: ${meal.label}</span><select data-action="dietMeal" data-date="${day.date}" data-slot="${meal.slot}" data-field="status">${mealStatusOptions(meal.status)}</select><input placeholder="Required if not on-plan" value="${escapeHtml(meal.reason)}" data-action="dietMeal" data-date="${day.date}" data-slot="${meal.slot}" data-field="reason" /></div>`).join('')}</div>`).join('')}</div></div>`;
}

function reportTab(report, plan, diet) {
  return `<section class="panel"><p class="eyebrow">Weekly report</p><h2>Confirm adherence before generating report</h2><p class="muted">Tick each completed workout and confirm each planned meal. Unconfirmed workouts or meals block the report until explained.</p>${reportChecklists(plan, diet)}${report.validation.ok ? '<p class="success">Report ready.</p>' : `<div class="blocker"><strong>Report blocked until resolved</strong>${report.validation.issues.map((issue) => `<p>${issue}</p>`).join('')}</div>`}<div class="actions"><button class="primary" data-action="copyReport" ${report.validation.ok ? '' : 'disabled'}>Copy weekly report</button><button data-action="addVariance">Add variance</button></div><textarea readonly>${escapeHtml(report.text)}</textarea><h3>Variance log</h3><div class="variance-list">${state.variances.map((v, index) => `<div class="variance"><input type="date" value="${v.date}" data-action="variance" data-index="${index}" data-field="date"/><select data-action="variance" data-index="${index}" data-field="type">${optionList(VARIANCE_TYPES, v.type)}</select><input placeholder="Planned" value="${escapeHtml(v.planned)}" data-action="variance" data-index="${index}" data-field="planned"/><input placeholder="Actual" value="${escapeHtml(v.actual)}" data-action="variance" data-index="${index}" data-field="actual"/><select data-action="variance" data-index="${index}" data-field="impact">${optionList(IMPACTS, v.impact)}</select><input placeholder="Notes" value="${escapeHtml(v.notes)}" data-action="variance" data-index="${index}" data-field="notes"/></div>`).join('')}</div></section>`;
}

function render() {
  const plan = generatePlan(state.rows);
  const diet = buildDiet(plan, state.settings, state.dietEdits);
  const report = weeklyReport({ ...state, rows: plan });
  app.innerHTML = `<header class="app-header"><div><p class="eyebrow">Fitness Programme</p><h1>Transformation Engine <span>v2.4</span></h1><p>Live rota-aware training, meal-level diet planning, shopping and weekly reporting.</p></div><div class="actions"><button data-action="save">Save locally</button><button data-action="reset">Reset</button></div></header>${statCards(plan, diet)}${nav()}${state.activeTab === 'plan' ? planTab() : ''}${state.activeTab === 'calendar' ? calendarTab(plan) : ''}${state.activeTab === 'workouts' ? workoutsTab(plan) : ''}${state.activeTab === 'diet' ? dietTab(diet) : ''}${state.activeTab === 'shopping' ? shoppingTab(diet) : ''}${state.activeTab === 'report' ? reportTab(report, plan, diet) : ''}`;
}

app.addEventListener('change', (event) => {
  const el = event.target;
  const action = el.dataset.action;
  if (action === 'setting') updateSettings(el.dataset.field, el.value);
  if (action === 'row') updateRow(Number(el.dataset.index), el.dataset.field, el.type === 'checkbox' ? el.checked : el.value);
  if (action === 'mealWanted') updateMealWanted(Number(el.dataset.index), el.dataset.slot, el.checked);
  if (action === 'dietDay') updateDietDay(el.dataset.date, el.dataset.field, el.value);
  if (action === 'dietMeal') updateDietMeal(el.dataset.date, el.dataset.slot, el.dataset.field, el.value);
  if (action === 'shoppingDate') toggleShoppingDate(el.dataset.date, el.checked);
  if (action === 'hideChecked') setState((draft) => { draft.shopping.hideChecked = el.checked; return draft; });
  if (action === 'shopTick') toggleShoppingTick(el.dataset.key, el.checked);
  if (action === 'variance') updateVariance(Number(el.dataset.index), el.dataset.field, el.value);
});

app.addEventListener('click', (event) => {
  const el = event.target.closest('button');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'tab') setState((draft) => { draft.activeTab = el.dataset.tab; return draft; });
  if (action === 'generate') generateNewPlan();
  if (action === 'regenFuture') regenerateFutureOnly();
  if (action === 'save') { saveState(); alert('Saved locally.'); }
  if (action === 'reset' && confirm('Reset local v2.4 data?')) setState(makeInitialState());
  if (action === 'shopScope') selectShoppingScope(el.dataset.scope);
  if (action === 'copyReport') copyWeeklyReport();
  if (action === 'addVariance') addVariance();
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
render();

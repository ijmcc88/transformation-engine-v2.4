export const SHIFTS = ['', 'Day', 'Mid', 'Paeds Mid', 'Late', 'On-call', 'SPA', 'CADRE', 'AL', 'Off'];
export const EQUIPMENT = ['', 'Full gym', 'Home dumbbells + bench', 'Hotel gym', 'Cardio/swim only', 'No gym'];
export const CONSTRAINTS = ['', 'Must train early', 'No training', 'Cardio/swim only', 'Travel/social', 'Home/hotel only'];
export const MEAL_SLOTS = ['breakfast', 'lunch', 'snack', 'dinner'];
export const DAY_STATUSES = ['on-plan', 'flexible/off-plan', 'protein-protection', 'travel/social'];
export const MEAL_STATUSES = ['planned', 'completed/locked', 'off-plan/flexible', 'skipped/incomplete'];
export const IMPACTS = ['Helpful', 'Neutral', 'Minor issue', 'Moderate issue', 'Major issue'];
export const VARIANCE_TYPES = ['Missed workout', 'Swapped workout', 'Extra cardio/swim', 'Diet deviation', 'Social flexibility', 'Work snacks/grazing', 'Poor sleep/fatigue', 'Other'];
export const LIFTS = ['Upper Push', 'Lower + Core', 'Upper Pull', 'Super Arms'];
const ARM_HEAVY = new Set(['Upper Push', 'Upper Pull', 'Super Arms']);

export const PROGRAMME_MODES = {
  standard: { label: 'Standard Physique + Fitness', workoutTemplate: 'standard', dietTemplate: 'strictCut' },
  recovery: { label: 'Low Energy / Recovery', workoutTemplate: 'recovery', dietTemplate: 'recovery' },
  beast: { label: 'Beast Mode / Progression', workoutTemplate: 'beast', dietTemplate: 'performance' },
  hardShred: { label: 'Hard Shred', workoutTemplate: 'standard', dietTemplate: 'hardShred' },
  flexible: { label: 'Flexible Travel / Social', workoutTemplate: 'flexible', dietTemplate: 'social' }
};

export const WORKOUT_TEMPLATES = {
  standard: { label: 'Standard Aesthetic Cut', note: 'Normal volume, RIR 1-2, optional finishers controlled.' },
  recovery: { label: 'Recovery / Low Energy', note: 'Reduce load 10-15%, remove one set from major exercises, no drop sets.' },
  beast: { label: 'Beast Mode / Progression', note: 'Progression focus, strategic extras, 0-1 RIR only on selected key lifts.' },
  flexible: { label: 'Flexible Travel / Social', note: 'Best-available session logic with hotel/home/cardio substitutions.' }
};

export const DIET_TEMPLATES = {
  strictCut: { label: 'Strict Lidl Cut', note: 'Strict weekday cut framework.' },
  recovery: { label: 'Recovery / Low Energy Diet', note: 'Strict but slightly easier, lower decision load.' },
  performance: { label: 'Performance / Higher-Carb Training', note: 'Higher-carb options for harder lifting days.' },
  hardShred: { label: 'Hard Shred Diet', note: 'Tighter cut days; use sparingly.' },
  social: { label: 'Social / Travel Principles', note: 'Protein-protection and planned flexibility.' }
};

export const WORKOUTS = {
  'Upper Push': {
    purpose: 'Upper chest, delts, pressing strength and optional light arm frequency.',
    exercises: [
      ['Incline Machine or Smith Press', '5 x 6-8', 'Main upper-chest strength movement.'],
      ['Incline DB Press', '4 x 8-10', 'Secondary upper-chest volume.'],
      ['Seated DB Shoulder Press', '3-4 x 8-10', 'Controlled delt press.'],
      ['Cable Lateral Raise', '4 x 12-15', 'Rounded-delt work.'],
      ['High-to-Low Cable Fly / Chest Fly', '3 x 12-15', 'Chest finisher.'],
      ['Optional Triceps Pushdown', '2-3 x 10-12', 'Only if recovery allows.'],
      ['Optional Cable Hammer Curl Add-On', '2 x 10-12', 'Light arm-frequency add-on only.']
    ]
  },
  'Lower + Core': {
    purpose: 'Balanced athletic legs and trunk strength without making the programme leg-dominant.',
    exercises: [
      ['Back Squat', '5 x 5', 'Primary lower-body strength.'],
      ['Romanian Deadlift', '4 x 6-8', 'Hamstrings/glutes; hinge position stays strict.'],
      ['Bulgarian Split Squat', '3 x 8-10/leg', 'Unilateral leg work.'],
      ['Leg Extension', '3 x 10-12', 'Quad volume.'],
      ['Hamstring Curl', '3 x 10-12', 'Hamstring isolation.'],
      ['Ab Wheel', '4 x 8-10', 'Anti-extension core.'],
      ['Dead Bugs', '3 x 10/side', 'Controlled trunk work.']
    ]
  },
  'Upper Pull': {
    purpose: 'Back width/thickness, rear delts and controlled biceps support for V-taper.',
    exercises: [
      ['Lat Pulldown', '5 x 8-10', 'Primary vertical pull.'],
      ['Straight-Arm Pulldown', '3 x 12-15', 'Lat isolation and width focus.'],
      ['Seated Row', '3-4 x 8-10', 'Main horizontal pull.'],
      ['Chest-Supported Row', '3 x 10-12', 'Upper-back thickness.'],
      ['Rear Delt Fly', '3 x 15-20', 'Rear delts and shoulder roundness.'],
      ['Optional Incline DB Curl', '2-3 x 10-12', 'Biceps support.']
    ]
  },
  'Super Arms': {
    purpose: 'Dedicated arm-dominance day with triceps-led thickness, biceps volume and finishers.',
    exercises: [
      ['Warm-up Row', '10 minutes', 'Top of Zone 2 / low Zone 3.'],
      ['EZ or Machine Preacher Curl', '3 x 8-10', 'Strict biceps loading.'],
      ['Cable Pushdown', '3-4 x 10-12', 'Main triceps pushdown.'],
      ['Incline DB Curl', '3-4 x 10-12, 3s eccentric', 'Long-head biceps bias.'],
      ['Overhead Rope Extension', '3-4 x 12-15', 'Long-head triceps.'],
      ['Hammer Curl', '3 x 10-12', 'Brachialis/forearm contribution.'],
      ['Bayesian Cable Curl', '3 x 12-15', 'High-tension curl finisher.'],
      ['Farmer\'s Carries', '2-4 carries', 'Default finisher where time allows.']
    ]
  },
  'Cardio/Swim': {
    purpose: 'Cut support, aerobic conditioning, low-impact upper-body work and decompression.',
    exercises: [
      ['Zone 2 cardio', '20 minutes', 'Bike or equivalent.'],
      ['Skillmill high/low intervals', '15 minutes', 'Aim Zone 3-4 without burying recovery.'],
      ['Swim', '1 km', 'Technique-led low-impact conditioning and mental reset.']
    ]
  }
};


const EQUIPMENT_SUBSTITUTIONS = {
  'Home dumbbells + bench': {
    'Incline Machine or Smith Press': 'Incline DB Press',
    'Cable Lateral Raise': 'DB Lateral Raise',
    'High-to-Low Cable Fly / Chest Fly': 'DB Fly / DB Press-Around',
    'Optional Triceps Pushdown': 'DB Skullcrusher / Close-Grip DB Press',
    'Optional Cable Hammer Curl Add-On': 'DB Hammer Curl',
    'Back Squat': 'Goblet Squat / DB Front Squat',
    'Romanian Deadlift': 'DB Romanian Deadlift',
    'Leg Extension': 'Tempo Goblet Squat',
    'Hamstring Curl': 'Slider Curl / Hamstring Walkout',
    'Lat Pulldown': 'DB Pullover / Band Pulldown',
    'Straight-Arm Pulldown': 'DB Pullover',
    'Seated Row': 'Chest-Supported DB Row',
    'EZ or Machine Preacher Curl': 'Incline DB Curl',
    'Cable Pushdown': 'DB Skullcrusher / Close-Grip DB Press',
    'Overhead Rope Extension': 'DB Overhead Extension',
    'Bayesian Cable Curl': 'Incline DB Curl Substitute'
  },
  'Hotel gym': {
    'Incline Machine or Smith Press': 'Incline DB or Machine Press',
    'Cable Lateral Raise': 'DB/Cable Lateral Raise',
    'High-to-Low Cable Fly / Chest Fly': 'Cable/Pec Deck/DB Fly',
    'Back Squat': 'Leg Press or Goblet Squat',
    'Leg Extension': 'Leg Extension or Leg Press',
    'Seated Row': 'Cable/Machine Row',
    'Bayesian Cable Curl': 'Cable Curl or Incline DB Curl'
  }
};

export function tailorExerciseName(name, equipment) {
  return EQUIPMENT_SUBSTITUTIONS[equipment]?.[name] || name;
}

export function tailoredWorkout(session, equipment = 'Full gym', workoutTemplate = 'standard') {
  const workout = WORKOUTS[session];
  if (!workout) return null;
  let exercises = workout.exercises.map(([name, prescription, notes]) => {
    let adjustedPrescription = prescription;
    let adjustedNotes = notes;
    if (workoutTemplate === 'recovery') {
      adjustedPrescription = session === 'Cardio/Swim' ? prescription : `${prescription}; reduce 1 set or 10-15% load`;
      adjustedNotes = `${notes} Recovery mode: keep 2-3 RIR; no grinders or drop sets.`;
    }
    if (workoutTemplate === 'beast') {
      adjustedNotes = `${notes} Beast mode: progress only if recovery, elbows and shoulders are good.`;
    }
    if (workoutTemplate === 'flexible') {
      adjustedNotes = `${notes} Flexible mode: closest available equivalent is acceptable.`;
    }
    return [tailorExerciseName(name, equipment), adjustedPrescription, adjustedNotes];
  });
  if (equipment === 'Cardio/swim only' && session !== 'Cardio/Swim') {
    exercises = [['Cardio/swim only substitute', '30-45 minutes', 'Use Zone 2 cardio and/or 1 km swim; do not force a lifting session without equipment.']];
  }
  return { ...workout, equipment, exercises };
}

export const MEAL_OPTIONS = {
  breakfast: [
    { id: 'yoghurt-oats-berries', label: 'Yoghurt, oats, berries', kcal: 420, protein: 45, ingredients: { yoghurt: 450, raspberries: 100, oats: 25, flaxseed: 10 } },
    { id: 'yoghurt-banana', label: 'Yoghurt + banana light breakfast', kcal: 360, protein: 34, ingredients: { yoghurt: 300, banana: 1 } },
    { id: 'eggs-chicken-potatoes', label: 'Eggs, chicken, potatoes', kcal: 520, protein: 55, ingredients: { eggs: 2, chicken: 150, potatoes: 150, greenVeg: 200 } }
  ],
  lunch: [
    { id: 'chicken-rice-veg', label: 'Chicken, rice, green veg', kcal: 520, protein: 65, ingredients: { chicken: 220, cookedRice: 100, greenVeg: 300 } },
    { id: 'chicken-rice-salad', label: 'Chicken, rice, salad', kcal: 540, protein: 65, ingredients: { chicken: 220, cookedRice: 125, salad: 300 } },
    { id: 'large-chicken-rice-veg', label: 'Larger chicken, rice, green veg', kcal: 560, protein: 70, ingredients: { chicken: 240, cookedRice: 100, greenVeg: 300 } }
  ],
  snack: [
    { id: 'bar-apple', label: 'Protein bar + apple', kcal: 280, protein: 25, ingredients: { bars: 1, apples: 1 } },
    { id: 'pudding-apple', label: 'High-protein pudding + apple', kcal: 260, protein: 25, ingredients: { puddings: 1, apples: 1 } },
    { id: 'pudding-only', label: 'High-protein pudding', kcal: 160, protein: 20, ingredients: { puddings: 1 } }
  ],
  dinner: [
    { id: 'turkey-passata-veg', label: 'Turkey mince, passata, green veg', kcal: 560, protein: 65, ingredients: { turkey: 250, passata: 200, greenVeg: 300, oliveOil: 10 } },
    { id: 'salmon-potatoes-veg', label: 'Salmon, potatoes, green veg', kcal: 580, protein: 42, ingredients: { salmon: 120, potatoes: 300, greenVeg: 400, oliveOil: 5 } },
    { id: 'cod-potatoes-veg', label: 'Cod, potatoes, green veg', kcal: 520, protein: 65, ingredients: { cod: 250, potatoes: 150, greenVeg: 400, oliveOil: 20 } }
  ]
};

const DEFAULT_ROTATIONS = {
  strictCut: [
    { breakfast: 'yoghurt-oats-berries', lunch: 'chicken-rice-veg', snack: 'bar-apple', dinner: 'turkey-passata-veg' },
    { breakfast: 'yoghurt-oats-berries', lunch: 'chicken-rice-salad', snack: 'pudding-apple', dinner: 'salmon-potatoes-veg' },
    { breakfast: 'yoghurt-oats-berries', lunch: 'large-chicken-rice-veg', snack: 'bar-apple', dinner: 'cod-potatoes-veg' }
  ],
  recovery: [
    { breakfast: 'yoghurt-banana', lunch: 'chicken-rice-veg', snack: 'pudding-only', dinner: 'turkey-passata-veg' }
  ],
  performance: [
    { breakfast: 'yoghurt-oats-berries', lunch: 'chicken-rice-salad', snack: 'bar-apple', dinner: 'salmon-potatoes-veg' },
    { breakfast: 'eggs-chicken-potatoes', lunch: 'large-chicken-rice-veg', snack: 'bar-apple', dinner: 'cod-potatoes-veg' }
  ],
  hardShred: [
    { breakfast: 'yoghurt-banana', lunch: 'chicken-rice-veg', snack: 'pudding-only', dinner: 'cod-potatoes-veg' }
  ],
  social: [
    { breakfast: 'yoghurt-banana', lunch: 'chicken-rice-veg', snack: 'bar-apple', dinner: 'turkey-passata-veg' }
  ]
};

export function pad2(n) { return String(n).padStart(2, '0'); }
export function toIsoDate(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
export function addDays(date, days) { const d = new Date(date); d.setDate(d.getDate() + days); return d; }
export function todayIso() { return toIsoDate(new Date()); }
export function nextFridayIso() {
  const d = new Date();
  const distance = (5 - d.getDay() + 7) % 7;
  return toIsoDate(addDays(d, distance));
}
export function formatDate(iso) { return iso ? new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' }) : ''; }
export function isWeekend(iso) { const day = new Date(`${iso}T12:00:00`).getDay(); return day === 0 || day === 6; }
export function daysBetween(a, b) { return Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 86400000); }

export function makeRows(startDate, weeks) {
  const start = new Date(`${startDate}T12:00:00`);
  const length = Math.min(4, Math.max(1, Number(weeks || 1))) * 7;
  return Array.from({ length }, (_, index) => ({
    date: toIsoDate(addDays(start, index)),
    shift: '',
    equipment: '',
    constraint: '',
    mealsMode: 'full',
    mealsWanted: { breakfast: true, lunch: true, snack: true, dinner: true },
    workoutDone: false,
    locked: false
  }));
}

export function defaultSettings() {
  const programmeMode = 'standard';
  return {
    startDate: nextFridayIso(),
    weeks: 1,
    programmeMode,
    workoutTemplate: PROGRAMME_MODES[programmeMode].workoutTemplate,
    dietTemplate: PROGRAMME_MODES[programmeMode].dietTemplate
  };
}

export function makeInitialState() {
  const settings = defaultSettings();
  const rows = makeRows(settings.startDate, settings.weeks);
  return { settings, rows, dietEdits: {}, variances: [], shopping: { selectedDates: rows.map((r) => r.date), ticks: {}, hideChecked: false }, activeTab: 'plan' };
}

function canTrain(row) {
  if (!row.date || !row.equipment) return false;
  if (row.constraint === 'No training' || row.equipment === 'No gym') return false;
  if (row.shift === 'AL') return false;
  return true;
}

function score(row, session) {
  if (!canTrain(row)) return -999;
  let value = 0;
  if (row.constraint === 'Must train early') value += 8;
  if (['Day', 'Off', 'SPA', 'CADRE'].includes(row.shift)) value += 5;
  if (['Mid', 'Paeds Mid', 'Late'].includes(row.shift)) value += 4;
  if (row.shift === 'On-call') value += session === 'Lower + Core' ? 1 : 3;
  if (isWeekend(row.date)) value += 3;
  if (row.equipment === 'Full gym') value += 4;
  if (row.equipment === 'Home dumbbells + bench') value += session === 'Lower + Core' ? 0 : 2;
  if (row.equipment === 'Hotel gym') value += 1;
  if (row.equipment === 'Cardio/swim only') value += session === 'Cardio/Swim' ? 10 : -30;
  if (row.constraint === 'Cardio/swim only') value += session === 'Cardio/Swim' ? 10 : -30;
  if (row.constraint === 'Travel/social') value -= 7;
  return value;
}

export function generatePlan(rows) {
  const planned = rows.map((row) => ({ ...row, session: row.session || 'Rest / flexible', warning: '' }));
  const weeks = {};
  planned.forEach((row, index) => {
    if (row.locked) return;
    const d = new Date(`${row.date}T12:00:00`);
    const key = toIsoDate(addDays(d, -((d.getDay() + 6) % 7)));
    weeks[key] = weeks[key] || [];
    weeks[key].push({ row, index });
  });

  Object.entries(weeks).forEach(([weekKey, week]) => {
    week.forEach(({ index }) => { planned[index].session = 'Rest / flexible'; });
    const used = new Set();
    const placed = [];
    const configured = week.some(({ row }) => row.shift || row.equipment || row.constraint);
    LIFTS.forEach((session) => {
      let best = null;
      let bestScore = -999;
      week.forEach((candidate) => {
        const { row, index } = candidate;
        if (used.has(index) || !canTrain(row)) return;
        if (row.equipment === 'Cardio/swim only' || row.constraint === 'Cardio/swim only') return;
        let s = score(row, session);
        placed.forEach((p) => {
          if (Math.abs(daysBetween(p.date, row.date)) === 1 && ARM_HEAVY.has(p.session) && ARM_HEAVY.has(session)) s -= 5;
        });
        if (session === 'Lower + Core' && row.shift === 'On-call') s -= 4;
        if (s > bestScore) { bestScore = s; best = candidate; }
      });
      if (best && bestScore > -50) {
        planned[best.index].session = session;
        used.add(best.index);
        placed.push({ session, date: best.row.date });
      }
    });

    let cardioBest = null;
    let cardioScore = -999;
    week.forEach((candidate) => {
      const { row, index } = candidate;
      if (used.has(index) || !canTrain(row) || row.equipment === 'No gym') return;
      const s = score(row, 'Cardio/Swim');
      if (s > cardioScore) { cardioScore = s; cardioBest = candidate; }
    });
    if (cardioBest && cardioScore > -50) planned[cardioBest.index].session = 'Cardio/Swim';

    const liftCount = week.filter(({ index }) => LIFTS.includes(planned[index].session)).length;
    const cardioCount = week.filter(({ index }) => planned[index].session === 'Cardio/Swim').length;
    week.forEach(({ row, index }) => {
      const warnings = [];
      if (row.shift === 'AL') warnings.push('AL requires gym/travel/social clarification.');
      if (row.shift === 'On-call' && planned[index].session !== 'Rest / flexible') warnings.push('On-call: train before shift; reduce only if genuinely flat.');
      if (row.constraint === 'Travel/social') warnings.push('Travel/social constraint: keep expectations realistic.');
      if (index === week[0].index && configured) {
        if (liftCount < 4) warnings.push(`Week starting ${formatDate(weekKey)} fits only ${liftCount}/4 main lifts.`);
        if (cardioCount < 1) warnings.push('No cardio/swim fitted this week.');
      }
      planned[index].warning = warnings.join(' ');
    });
  });
  return planned;
}

export function defaultMealIdsForDay(index, dietTemplate) {
  const rotation = DEFAULT_ROTATIONS[dietTemplate] || DEFAULT_ROTATIONS.strictCut;
  return rotation[index % rotation.length];
}

export function getMealOption(slot, id) {
  return (MEAL_OPTIONS[slot] || []).find((m) => m.id === id) || MEAL_OPTIONS[slot]?.[0];
}

export function buildDietDay(row, rowIndex, settings, edits = {}) {
  const dayEdit = edits[row.date] || {};
  const defaultIds = defaultMealIdsForDay(rowIndex, settings.dietTemplate);
  const mealsWanted = row.mealsMode === 'none'
    ? { breakfast: false, lunch: false, snack: false, dinner: false }
    : row.mealsMode === 'custom'
      ? row.mealsWanted
      : { breakfast: true, lunch: true, snack: true, dinner: true };
  const meals = MEAL_SLOTS.filter((slot) => mealsWanted?.[slot]).map((slot) => {
    const edit = dayEdit.meals?.[slot] || {};
    const recipeId = edit.recipeId || defaultIds[slot];
    const option = getMealOption(slot, recipeId);
    return {
      slot,
      recipeId,
      label: option.label,
      kcal: option.kcal,
      protein: option.protein,
      ingredients: option.ingredients,
      status: edit.status || 'planned',
      reason: edit.reason || '',
      locked: edit.status === 'completed/locked' || Boolean(edit.locked)
    };
  });
  return {
    date: row.date,
    dayStatus: dayEdit.dayStatus || 'on-plan',
    meals,
    kcal: meals.filter((m) => m.status === 'planned' || m.status === 'completed/locked').reduce((s, m) => s + m.kcal, 0),
    protein: meals.filter((m) => m.status === 'planned' || m.status === 'completed/locked').reduce((s, m) => s + m.protein, 0)
  };
}

export function buildDiet(rows, settings, edits = {}) {
  return rows.map((row, index) => buildDietDay(row, index, settings, edits));
}

export function shoppingListFromMeals(dietDays, selectedDates = []) {
  const selected = new Set(selectedDates);
  const totals = {};
  if (!selectedDates.length) return [];
  dietDays.forEach((day) => {
    if (!selected.has(day.date)) return;
    day.meals.forEach((meal) => {
      if (meal.status !== 'planned' || meal.locked) return;
      Object.entries(meal.ingredients || {}).forEach(([key, value]) => {
        totals[key] = (totals[key] || 0) + value;
      });
    });
  });
  return Object.entries(totals).map(([key, amount]) => ({ key, item: ingredientLabel(key), amount: formatAmount(key, amount), detail: ingredientDetail(key) }));
}

export function ingredientLabel(key) {
  return ({
    yoghurt: 'Milbona High Protein Greek Style Yoghurt',
    raspberries: 'Frozen raspberries',
    oats: 'Crownfield oats',
    flaxseed: 'Alesto milled flaxseed',
    chicken: 'Birchwood chicken breast',
    cookedRice: 'Cooked basmati rice',
    greenVeg: 'Low-carb green veg',
    salad: 'Salad',
    bars: 'Lidl High Protein Bars',
    apples: 'Apples',
    turkey: 'Lean turkey mince 7%',
    passata: 'Passata',
    oliveOil: 'Olive oil',
    puddings: 'Milbona High Protein Pudding',
    salmon: 'Salmon fillet',
    potatoes: 'Potatoes',
    cod: 'Lighthouse Bay cod fillets',
    banana: 'Bananas',
    eggs: 'Eggs'
  })[key] || key;
}


export function ingredientDetail(key) {
  return ({
    yoghurt: 'Use high-protein Greek-style yoghurt; verify pot size and protein if brand changes.',
    raspberries: 'Frozen raspberries are easiest; fresh berries are fine if weighed.',
    oats: 'Plain oats; weigh dry.',
    flaxseed: 'Milled flaxseed; keep to measured grams.',
    chicken: 'Raw chicken breast weight; cook fresh or batch cook plainly.',
    cookedRice: 'Cooked rice weight required; buy dry basmati and portion after cooking.',
    greenVeg: 'Suggested: broccoli, green beans, spinach, courgette, cabbage, cauliflower or mushrooms.',
    salad: 'Suggested: mixed leaf, cucumber, tomato, peppers; avoid oily dressings unless tracked.',
    bars: 'Lidl high-protein bar; flavour macros vary, check label.',
    apples: 'Standard apples; count as individual pieces.',
    turkey: 'Lean turkey mince, ideally ~7% fat; raw weight.',
    passata: 'Plain passata; avoid jars with added oil/sugar where possible.',
    oliveOil: 'Measure on scales or spoon; do not free-pour.',
    puddings: 'Milbona high-protein pudding or equivalent; flavour macros vary.',
    salmon: 'Raw salmon fillet weight.',
    potatoes: 'Raw potato weight before cooking.',
    cod: 'Cod fillets; verify pack size/macros if using breaded or sauced versions.',
    banana: 'Medium banana counted as one item.',
    eggs: 'Whole eggs counted individually.'
  })[key] || 'Check exact product and label if substituting.';
}

export function mealIngredientsText(meal) {
  return Object.entries(meal.ingredients || {}).map(([key, amount]) => `${ingredientLabel(key)} ${formatAmount(key, amount)}`).join(', ');
}

export function formatAmount(key, amount) {
  if (['bars', 'apples', 'puddings', 'banana', 'eggs'].includes(key)) return `${amount} ${amount === 1 ? 'item' : 'items'}`;
  if (amount < 1000) return `${amount}g`;
  return `${(amount / 1000).toFixed(amount % 1000 === 0 ? 0 : 2)}kg`;
}

export function validateWeeklyReport(rows, dietDays) {
  const issues = [];
  rows.forEach((row) => {
    const isWorkout = row.session && row.session !== 'Rest / flexible';
    if (isWorkout && !row.workoutDone && !String(row.workoutNote || '').trim()) {
      issues.push(`${formatDate(row.date)} ${row.session}: workout not ticked done and no explanation entered`);
    }
  });
  dietDays.forEach((day) => {
    day.meals.forEach((meal) => {
      if (meal.status === 'planned') issues.push(`${formatDate(day.date)} ${meal.slot}: meal not confirmed complete/off-plan/skipped`);
      const needsReason = meal.status === 'off-plan/flexible' || meal.status === 'skipped/incomplete';
      if (needsReason && !meal.reason.trim()) issues.push(`${formatDate(day.date)} ${meal.slot}: ${meal.status} needs explanation`);
    });
  });
  const offPlanEquivalent = dietDays.reduce((sum, day) => {
    const allMeals = Math.max(1, day.meals.length);
    const offMeals = day.meals.filter((m) => m.status === 'off-plan/flexible' || m.status === 'skipped/incomplete').length;
    const dayPenalty = ['flexible/off-plan', 'travel/social'].includes(day.dayStatus) ? 1 : day.dayStatus === 'protein-protection' ? 0.5 : 0;
    return sum + Math.max(dayPenalty, offMeals / allMeals);
  }, 0);
  if (offPlanEquivalent > 2) issues.push(`Off-plan equivalent is ${offPlanEquivalent.toFixed(1)} days; exceeds 2/week ceiling`);
  return { ok: issues.length === 0, issues, offPlanEquivalent };
}

export function weeklyReport(state) {
  const plan = generatePlan(state.rows);
  const diet = buildDiet(plan, state.settings, state.dietEdits);
  const validation = validateWeeklyReport(plan, diet);
  const lines = [];
  lines.push('TRANSFORMATION ENGINE WEEKLY REPORT FOR CHATGPT');
  lines.push('');
  lines.push('PROGRAMME SETTINGS');
  lines.push(`Programme mode: ${PROGRAMME_MODES[state.settings.programmeMode]?.label || state.settings.programmeMode}`);
  lines.push(`Workout template: ${WORKOUT_TEMPLATES[state.settings.workoutTemplate]?.label || state.settings.workoutTemplate}`);
  lines.push(`Diet template: ${DIET_TEMPLATES[state.settings.dietTemplate]?.label || state.settings.dietTemplate}`);
  lines.push(`Start date: ${state.settings.startDate}`);
  lines.push(`Plan length: ${state.settings.weeks} week(s)`);
  lines.push('');
  lines.push('PLANNED CALENDAR');
  plan.forEach((row) => lines.push(`${formatDate(row.date)} | ${row.shift || 'Blank'} | ${row.equipment || 'No equipment'} | ${row.constraint || 'No constraint'} | ${row.session}${row.warning ? ` | warning: ${row.warning}` : ''}`));
  lines.push('');
  lines.push('WORKOUT COMPLETION');
  plan.filter((row) => row.session && row.session !== 'Rest / flexible').forEach((row) => {
    lines.push(`${formatDate(row.date)} | ${row.session} | ${row.workoutDone ? 'done' : 'not confirmed'}${row.workoutNote ? ` | note: ${row.workoutNote}` : ''}`);
  });
  lines.push('');
  lines.push('DIET PLAN / COMPLETION');
  diet.forEach((day) => {
    lines.push(`${formatDate(day.date)} | ${day.kcal} kcal | ${day.protein}g protein`);
    day.meals.forEach((meal) => lines.push(`- ${meal.slot}: ${meal.label} | ${mealIngredientsText(meal)} | ${meal.status}${meal.reason ? ` | reason: ${meal.reason}` : ''}`));
  });
  lines.push('');
  lines.push('VALIDATION');
  lines.push(validation.ok ? 'No unresolved diet/report issues.' : validation.issues.map((x) => `- ${x}`).join('\n'));
  lines.push('');
  lines.push('VARIANCE FROM PLAN');
  if (!state.variances?.length) lines.push('No variance logged.');
  else state.variances.forEach((v) => lines.push(`- ${v.date || 'No date'} | ${v.type} | planned: ${v.planned || 'n/a'} | actual: ${v.actual || 'n/a'} | impact: ${v.impact || 'Neutral'} | notes: ${v.notes || ''}`));
  return { text: lines.join('\n'), validation };
}

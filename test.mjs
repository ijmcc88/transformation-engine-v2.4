import assert from 'node:assert/strict';
import {
  makeInitialState,
  makeRows,
  generatePlan,
  buildDiet,
  shoppingListFromMeals,
  weeklyReport,
  PROGRAMME_MODES,
  WORKOUT_TEMPLATES,
  DIET_TEMPLATES,
  MEAL_SLOTS,
  MEAL_OPTIONS,
  tailoredWorkout,
  mealIngredientsText
} from './engine.mjs';

const state = makeInitialState();
assert.equal(state.rows.length, 7, 'Default v2.4 plan should start at 1 week');
assert.equal(PROGRAMME_MODES.standard.workoutTemplate, 'standard', 'Programme mode should map to workout template');
assert.ok(WORKOUT_TEMPLATES.standard, 'Standard workout template exists');
assert.ok(DIET_TEMPLATES.strictCut, 'Strict diet template exists');
assert.deepEqual(MEAL_SLOTS, ['breakfast', 'lunch', 'snack', 'dinner'], 'Meal slots should be breakfast/lunch/snack/dinner');
assert.ok(MEAL_OPTIONS.dinner.length >= 3, 'Dinner should have multiple options');

const rows = makeRows('2026-06-01', 1).map((row) => ({ ...row, shift: 'Off', equipment: 'Full gym' }));
rows[1].mealsMode = 'custom';
rows[1].mealsWanted = { breakfast: true, lunch: true, snack: true, dinner: false };
let plan = generatePlan(rows);
assert.equal(plan.length, 7, 'Planner preserves row count');
assert.ok(plan.some((row) => row.session === 'Upper Push'), 'Planner schedules Upper Push in available full-gym week');

const settings = { ...state.settings, dietTemplate: 'strictCut' };
let diet = buildDiet(plan, settings, {});
assert.equal(diet[1].meals.length, 3, 'Custom meal selection should generate only selected meals');
assert.ok(!diet[1].meals.some((meal) => meal.slot === 'dinner'), 'Unselected dinner should not appear in diet plan');
assert.ok(mealIngredientsText(diet[0].meals[0]).includes('Yoghurt'), 'Meal ingredient text should include ingredient details');

const allShopping = shoppingListFromMeals(diet, plan.map((row) => row.date));
assert.ok(allShopping.length > 0, 'Shopping list should generate from selected dates');
assert.ok(allShopping.some((item) => item.detail && item.detail.length > 10), 'Shopping items should include useful selection detail');
const noShopping = shoppingListFromMeals(diet, []);
assert.equal(noShopping.length, 0, 'No selected shopping dates should produce no shopping items');

const homeUpper = tailoredWorkout('Upper Push', 'Home dumbbells + bench', 'standard');
assert.ok(homeUpper.exercises.some(([name]) => name === 'Incline DB Press'), 'Workout tab should tailor exercises to home equipment');
const recoveryUpper = tailoredWorkout('Upper Push', 'Full gym', 'recovery');
assert.ok(recoveryUpper.exercises[0][1].includes('reduce 1 set'), 'Recovery template should alter prescription');

const completionEdits = {};
for (const day of diet) {
  completionEdits[day.date] = { meals: {} };
  for (const meal of day.meals) completionEdits[day.date].meals[meal.slot] = { status: 'completed/locked', recipeId: meal.recipeId };
}
plan = plan.map((row) => row.session && row.session !== 'Rest / flexible' ? { ...row, workoutDone: true } : row);
let report = weeklyReport({ ...state, settings, rows: plan, dietEdits: completionEdits });
assert.ok(report.validation.ok, 'Completed workouts and meals should allow report generation');
assert.ok(report.text.includes('WORKOUT COMPLETION'), 'Weekly report should include workout completion');
assert.ok(report.text.includes('DIET PLAN / COMPLETION'), 'Weekly report should include diet completion');

const unconfirmedReport = weeklyReport({ ...state, settings, rows: plan, dietEdits: {} });
assert.equal(unconfirmedReport.validation.ok, false, 'Unconfirmed planned meals should block report');

const offPlanEdits = structuredClone(completionEdits);
offPlanEdits[plan[0].date].meals.dinner = { status: 'off-plan/flexible', reason: 'Dinner out', recipeId: 'turkey-passata-veg' };
report = weeklyReport({ ...state, settings, rows: plan, dietEdits: offPlanEdits });
assert.ok(report.validation.ok, 'Explained off-plan meal should not block report');
assert.ok(report.text.includes('Dinner out'), 'Weekly report should include off-plan reason');

const badEdits = structuredClone(completionEdits);
badEdits[plan[0].date].meals.dinner = { status: 'off-plan/flexible', recipeId: 'turkey-passata-veg' };
const badReport = weeklyReport({ ...state, settings, rows: plan, dietEdits: badEdits });
assert.equal(badReport.validation.ok, false, 'Unexplained off-plan meal should block report');

const missedWorkout = plan.map((row, i) => i === 0 && row.session !== 'Rest / flexible' ? { ...row, workoutDone: false, workoutNote: '' } : row);
const missedWorkoutReport = weeklyReport({ ...state, settings, rows: missedWorkout, dietEdits: completionEdits });
assert.equal(missedWorkoutReport.validation.ok, false, 'Unconfirmed workout should block report');

console.log('Transformation Engine v2.4 self-tests passed.');

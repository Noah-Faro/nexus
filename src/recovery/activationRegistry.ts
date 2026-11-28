import { RECOVERY_UNIT_BY_ID, RECOVERY_UNITS } from './definitions';
import { EXERCISE_IMPACT_BY_ID, EXERCISE_IMPACT_GUIDE } from './exerciseImpactGuide';
import type {
  ActivationBudgetId,
  ActivationRole,
  MuscleRecoveryUnitId,
  ResolvedExerciseProfile,
} from './types';

export const ACTIVATION_REGISTRY_VERSION = 'phase11-activation-v1';

export const ROLE_WEIGHTS: Readonly<Record<ActivationRole, number>> = Object.freeze({
  primary: 1,
  secondary: 0.6,
  stabilizer: 0.25,
});

export const QUALITATIVE_EXERCISE_IDS = Object.freeze([
  'plank',
  'treadmill-run',
  'cycling',
  'rowing',
  'stairmaster',
  'side-plank',
  'elliptical',
  'stationary-bike',
  'incline-walking',
  'outdoor-run',
  'jump-rope',
  'swimming',
  'assault-bike',
  'ski-erg',
  'sled-push',
  'battle-ropes',
  'outdoor-walk',
] as const);

type ActivationBudgetTable = Readonly<
  Record<string, Readonly<Partial<Record<ActivationBudgetId, number>>>>
>;

export const ACTIVATION_BUDGET_REGISTRY: ActivationBudgetTable = Object.freeze({
  // PUSH
  'bench-press': { chest: 1, front_delts: 0.5, triceps: 0.6, rotator_cuff: 0.15, upper_back: 0.15 },
  'overhead-press': { front_delts: 1, side_delts: 0.45, triceps: 0.6, traps: 0.2, rotator_cuff: 0.25, upper_back: 0.2 },
  'incline-bench-press': { chest: 0.85, front_delts: 0.7, triceps: 0.5, rotator_cuff: 0.15, upper_back: 0.15 },
  'dumbbell-bench-press': { chest: 1, front_delts: 0.5, triceps: 0.55, rotator_cuff: 0.15, upper_back: 0.15 },
  'dumbbell-shoulder-press': { front_delts: 1, side_delts: 0.45, triceps: 0.55, traps: 0.15, rotator_cuff: 0.25, upper_back: 0.2 },
  'lateral-raise': { side_delts: 1, front_delts: 0.2, rear_delts: 0.15, traps: 0.2, rotator_cuff: 0.25 },
  'cable-lateral-raise': { side_delts: 1, front_delts: 0.2, rear_delts: 0.15, traps: 0.15, rotator_cuff: 0.25 },
  'cable-chest-fly': { chest: 1, front_delts: 0.2, upper_back: 0.1 },
  'chest-press-machine': { chest: 1, front_delts: 0.4, triceps: 0.5, rotator_cuff: 0.15, upper_back: 0.15 },
  'tricep-pushdown': { triceps: 1, forearms: 0.15 },
  'overhead-tricep-ext': { triceps: 1 },
  dips: { triceps: 1, chest: 0.7, front_delts: 0.4, rotator_cuff: 0.15, upper_back: 0.15 },
  'machine-pec-fly': { chest: 1, front_delts: 0.2, upper_back: 0.1 },
  'incline-dumbbell-bench-press': { chest: 0.85, front_delts: 0.7, triceps: 0.5, rotator_cuff: 0.15, upper_back: 0.15 },
  'dumbbell-chest-fly': { chest: 1, front_delts: 0.3, upper_back: 0.1, rotator_cuff: 0.15 },
  'decline-bench-press': { chest: 1, front_delts: 0.3, triceps: 0.55, rotator_cuff: 0.15, upper_back: 0.15 },
  'push-ups': { chest: 0.85, front_delts: 0.45, triceps: 0.5, upper_back: 0.15, abs: 0.2 },
  'machine-shoulder-press': { front_delts: 1, side_delts: 0.4, triceps: 0.5, traps: 0.15, rotator_cuff: 0.15, upper_back: 0.15 },
  'machine-lateral-raise': { side_delts: 1, front_delts: 0.2, rear_delts: 0.15, traps: 0.15, rotator_cuff: 0.2 },
  'cable-incline-fly': { chest: 1, front_delts: 0.35, upper_back: 0.1 },
  'skull-crushers': { triceps: 1, forearms: 0.15 },
  'dumbbell-skull-crushers': { triceps: 1, forearms: 0.2 },
  'dumbbell-tricep-kickback': { triceps: 1, rear_delts: 0.2, forearms: 0.15 },
  'cable-rope-overhead-tricep': { triceps: 1, forearms: 0.15, abs: 0.1 },
  'close-grip-bench-press': { triceps: 1, chest: 0.6, front_delts: 0.4, rotator_cuff: 0.15, upper_back: 0.15 },
  'assisted-dip-machine': { triceps: 1, chest: 0.65, front_delts: 0.35, rotator_cuff: 0.15, upper_back: 0.15 },
  'incline-chest-press-machine': { chest: 0.9, front_delts: 0.65, triceps: 0.5, rotator_cuff: 0.15, upper_back: 0.15 },
  'decline-chest-press-machine': { chest: 1, front_delts: 0.3, triceps: 0.5, rotator_cuff: 0.15, upper_back: 0.15 },
  'decline-dumbbell-bench-press': { chest: 1, front_delts: 0.3, triceps: 0.55, rotator_cuff: 0.15, upper_back: 0.15 },
  'smith-machine-bench-press': { chest: 1, front_delts: 0.45, triceps: 0.55, rotator_cuff: 0.15, upper_back: 0.15 },
  'smith-machine-incline-press': { chest: 0.9, front_delts: 0.65, triceps: 0.5, rotator_cuff: 0.15, upper_back: 0.15 },
  'cable-decline-fly': { chest: 1, front_delts: 0.25, upper_back: 0.1 },
  'incline-dumbbell-fly': { chest: 1, front_delts: 0.35, upper_back: 0.1, rotator_cuff: 0.15 },
  'chest-dips': { chest: 1, triceps: 0.75, front_delts: 0.45, rotator_cuff: 0.15, upper_back: 0.15 },
  'dumbbell-pullover': { chest: 0.9, lats: 0.7, triceps: 0.3, upper_back: 0.3, rotator_cuff: 0.15, abs: 0.15 },
  'smith-machine-shoulder-press': { front_delts: 1, side_delts: 0.4, triceps: 0.55, traps: 0.15, rotator_cuff: 0.15, upper_back: 0.15 },
  'seated-barbell-overhead-press': { front_delts: 1, side_delts: 0.45, triceps: 0.6, traps: 0.2, rotator_cuff: 0.2, upper_back: 0.2 },
  'arnold-press': { front_delts: 1, side_delts: 0.55, triceps: 0.5, traps: 0.15, rotator_cuff: 0.25, upper_back: 0.2 },
  'dumbbell-front-raise': { front_delts: 1, side_delts: 0.3, chest: 0.2, traps: 0.15, rotator_cuff: 0.15, upper_back: 0.1 },
  'cable-front-raise': { front_delts: 1, side_delts: 0.25, chest: 0.2, traps: 0.15, rotator_cuff: 0.15, upper_back: 0.1 },
  'barbell-upright-row': { side_delts: 1, traps: 0.7, front_delts: 0.45, biceps: 0.35, forearms: 0.25, upper_back: 0.15, rotator_cuff: 0.2 },
  'cable-upright-row': { side_delts: 1, traps: 0.65, front_delts: 0.4, biceps: 0.3, forearms: 0.2, upper_back: 0.15, rotator_cuff: 0.2 },
  'tricep-dip-machine': { triceps: 1, chest: 0.4, front_delts: 0.3, rotator_cuff: 0.1, upper_back: 0.1 },
  'tricep-extension-machine': { triceps: 1, forearms: 0.1 },
  'dumbbell-overhead-tricep-ext': { triceps: 1, forearms: 0.15, abs: 0.1, rotator_cuff: 0.1 },
  'cable-tricep-kickback': { triceps: 1, rear_delts: 0.2, forearms: 0.15 },
  'single-arm-cable-tricep-pushdown': { triceps: 1, forearms: 0.15 },

  // PULL
  'barbell-row': { upper_back: 1, lats: 0.7, rear_delts: 0.5, biceps: 0.5, forearms: 0.3, spinal_erectors: 0.3, traps: 0.45 },
  'lat-pulldown': { lats: 1, biceps: 0.6, upper_back: 0.35, rear_delts: 0.2, forearms: 0.25, traps: 0.25 },
  'pull-ups': { lats: 1, biceps: 0.6, upper_back: 0.35, rear_delts: 0.2, forearms: 0.3, traps: 0.25 },
  'chin-ups': { lats: 0.9, biceps: 0.8, upper_back: 0.3, forearms: 0.3, traps: 0.25 },
  'seated-cable-row': { upper_back: 1, lats: 0.7, rear_delts: 0.5, biceps: 0.5, forearms: 0.2, traps: 0.4 },
  'dumbbell-row': { lats: 0.9, upper_back: 0.8, rear_delts: 0.4, biceps: 0.5, forearms: 0.3, traps: 0.35, spinal_erectors: 0.2 },
  'bicep-curl': { biceps: 1, forearms: 0.25 },
  'hammer-curl': { biceps: 0.7, forearms: 0.7 },
  'cable-bicep-curl': { biceps: 1, forearms: 0.2 },
  'face-pull': { rear_delts: 1, upper_back: 0.7, traps: 0.4, side_delts: 0.25, biceps: 0.2, rotator_cuff: 0.6 },
  'machine-row': { upper_back: 1, lats: 0.7, rear_delts: 0.45, biceps: 0.5, forearms: 0.25, traps: 0.3 },
  't-bar-row': { upper_back: 1, lats: 0.75, rear_delts: 0.5, biceps: 0.5, forearms: 0.3, spinal_erectors: 0.35, traps: 0.35 },
  'reverse-pec-deck': { rear_delts: 1, upper_back: 0.6, traps: 0.4, side_delts: 0.2, rotator_cuff: 0.4 },
  'dumbbell-rear-delt-fly': { rear_delts: 1, upper_back: 0.6, traps: 0.4, side_delts: 0.25, rotator_cuff: 0.4, spinal_erectors: 0.2 },
  'straight-arm-pulldown': { lats: 1, upper_back: 0.5, rear_delts: 0.2, triceps: 0.3, abs: 0.2 },
  'incline-dumbbell-curl': { biceps: 1, forearms: 0.25 },
  'preacher-curl': { biceps: 1, forearms: 0.25 },
  'machine-preacher-curl': { biceps: 1, forearms: 0.2 },
  'cable-hammer-curl': { biceps: 0.7, forearms: 0.7 },
  'dumbbell-shrug': { traps: 1, upper_back: 0.3, forearms: 0.3 },
  'barbell-shrug': { traps: 1, upper_back: 0.3, forearms: 0.35, spinal_erectors: 0.2 },
  'lat-pulldown-machine': { lats: 1, biceps: 0.55, upper_back: 0.35, rear_delts: 0.2, forearms: 0.2, traps: 0.25 },
  'close-grip-lat-pulldown': { lats: 1, biceps: 0.65, upper_back: 0.4, rear_delts: 0.2, traps: 0.25, forearms: 0.25 },
  'single-arm-lat-pulldown': { lats: 1, biceps: 0.55, upper_back: 0.35, traps: 0.2, obliques: 0.2, forearms: 0.2 },
  'assisted-pull-up-machine': { lats: 1, biceps: 0.55, upper_back: 0.35, rear_delts: 0.2, traps: 0.25, forearms: 0.2 },
  'assisted-chin-up-machine': { lats: 0.9, biceps: 0.75, upper_back: 0.3, traps: 0.2, forearms: 0.2 },
  'pullover-machine': { lats: 1, upper_back: 0.5, chest: 0.35, triceps: 0.25, abs: 0.15 },
  'neutral-grip-pull-ups': { lats: 1, biceps: 0.65, forearms: 0.35, upper_back: 0.35, traps: 0.25, rear_delts: 0.2 },
  'chest-supported-t-bar-row': { upper_back: 1, lats: 0.75, traps: 0.45, rear_delts: 0.5, biceps: 0.5, forearms: 0.25 },
  'chest-supported-dumbbell-row': { upper_back: 1, lats: 0.7, traps: 0.45, rear_delts: 0.5, biceps: 0.5, forearms: 0.25 },
  'pendlay-row': { upper_back: 1, lats: 0.75, traps: 0.45, rear_delts: 0.5, spinal_erectors: 0.45, biceps: 0.45, forearms: 0.3 },
  'single-arm-cable-row': { upper_back: 0.9, lats: 0.85, traps: 0.35, rear_delts: 0.4, biceps: 0.5, forearms: 0.2, obliques: 0.25 },
  'low-row-machine': { lats: 1, upper_back: 0.75, traps: 0.35, rear_delts: 0.4, biceps: 0.5, forearms: 0.2 },
  'high-row-machine': { upper_back: 1, lats: 0.8, traps: 0.4, rear_delts: 0.5, biceps: 0.5, forearms: 0.2 },
  'inverted-row': { upper_back: 1, lats: 0.7, traps: 0.4, rear_delts: 0.45, biceps: 0.45, forearms: 0.2, abs: 0.2 },
  'back-extension': { spinal_erectors: 1, glutes: 0.65, hamstrings: 0.55, adductors: 0.15 },
  'back-extension-machine': { spinal_erectors: 1, glutes: 0.45, hamstrings: 0.35 },
  'reverse-hyperextension': { spinal_erectors: 0.9, glutes: 0.9, hamstrings: 0.55 },
  'cable-rear-delt-fly': { rear_delts: 1, upper_back: 0.55, traps: 0.35, rotator_cuff: 0.35, side_delts: 0.2 },
  'machine-shrug': { traps: 1, upper_back: 0.3, forearms: 0.25 },
  'cable-shrug': { traps: 1, upper_back: 0.3, forearms: 0.25 },
  'barbell-bicep-curl': { biceps: 1, forearms: 0.3 },
  'ez-bar-curl': { biceps: 1, forearms: 0.3 },
  'dumbbell-preacher-curl': { biceps: 1, forearms: 0.25 },
  'concentration-curl': { biceps: 1, forearms: 0.2 },
  'bayesian-cable-curl': { biceps: 1, forearms: 0.2 },
  'machine-bicep-curl': { biceps: 1, forearms: 0.2 },
  'reverse-barbell-curl': { forearms: 1, biceps: 0.45 },
  'dumbbell-wrist-curl': { forearms: 1 },
  'reverse-wrist-curl': { forearms: 1 },
  'farmers-walk': { forearms: 1, traps: 0.9, spinal_erectors: 0.5, abs: 0.4, obliques: 0.35, glutes: 0.25, calves: 0.2 },

  // LEGS
  squat: { quads: 1, glutes: 0.8, adductors: 0.5, hamstrings: 0.25, spinal_erectors: 0.35, abs: 0.25 },
  deadlift: { glutes: 1, spinal_erectors: 1, hamstrings: 0.8, adductors: 0.3, traps: 0.5, forearms: 0.5, quads: 0.3 },
  'romanian-deadlift': { hamstrings: 1, glutes: 0.8, spinal_erectors: 0.6, adductors: 0.25, forearms: 0.3 },
  'leg-press': { quads: 1, glutes: 0.6, adductors: 0.3, hamstrings: 0.2 },
  'leg-extension': { quads: 1 },
  'leg-curl': { hamstrings: 1, calves: 0.15 },
  'calf-raise': { calves: 1 },
  'bulgarian-split-squat': { quads: 1, glutes: 0.8, adductors: 0.3, hamstrings: 0.25 },
  'dumbbell-rdl': { hamstrings: 1, glutes: 0.8, spinal_erectors: 0.5, adductors: 0.25, forearms: 0.3 },
  'hack-squat': { quads: 1, glutes: 0.7, adductors: 0.4, hamstrings: 0.25 },
  'goblet-squat': { quads: 1, glutes: 0.75, adductors: 0.35, hamstrings: 0.25, abs: 0.25, spinal_erectors: 0.2 },
  'walking-lunge': { quads: 1, glutes: 0.85, adductors: 0.3, hamstrings: 0.3, calves: 0.2 },
  'seated-leg-curl': { hamstrings: 1, calves: 0.15 },
  'hip-thrust': { glutes: 1, hamstrings: 0.45, adductors: 0.3, quads: 0.2 },
  'machine-hip-thrust': { glutes: 1, hamstrings: 0.4, adductors: 0.25 },
  'standing-calf-raise': { calves: 1 },
  'seated-calf-raise': { calves: 1 },
  'hip-abductor-machine': { glutes: 1 },
  'hip-adductor-machine': { adductors: 1 },
  'front-squat': { quads: 1, glutes: 0.65, adductors: 0.4, hamstrings: 0.25, spinal_erectors: 0.4, abs: 0.35 },
  'smith-machine-squat': { quads: 1, glutes: 0.75, adductors: 0.45, hamstrings: 0.25, spinal_erectors: 0.2, abs: 0.15 },
  'pendulum-squat': { quads: 1, glutes: 0.65, adductors: 0.35, hamstrings: 0.2 },
  'belt-squat': { quads: 1, glutes: 0.75, adductors: 0.45, hamstrings: 0.25 },
  'v-squat-machine': { quads: 1, glutes: 0.7, adductors: 0.4, hamstrings: 0.25 },
  'reverse-lunge': { quads: 1, glutes: 0.85, adductors: 0.3, hamstrings: 0.3, calves: 0.15, forearms: 0.15 },
  'barbell-lunge': { quads: 1, glutes: 0.85, adductors: 0.3, hamstrings: 0.3, spinal_erectors: 0.2, abs: 0.15, calves: 0.15 },
  'dumbbell-step-up': { quads: 1, glutes: 0.85, adductors: 0.25, hamstrings: 0.25, calves: 0.2, forearms: 0.15 },
  'single-leg-press': { quads: 1, glutes: 0.7, adductors: 0.35, hamstrings: 0.25 },
  'smith-bulgarian-split-squat': { quads: 1, glutes: 0.8, adductors: 0.3, hamstrings: 0.25 },
  'stiff-leg-deadlift': { hamstrings: 1, glutes: 0.75, spinal_erectors: 0.7, adductors: 0.25, forearms: 0.3 },
  'sumo-deadlift': { glutes: 1, adductors: 0.9, hamstrings: 0.7, quads: 0.55, spinal_erectors: 0.75, traps: 0.45, forearms: 0.45 },
  'trap-bar-deadlift': { quads: 0.9, glutes: 0.9, hamstrings: 0.65, adductors: 0.3, spinal_erectors: 0.7, traps: 0.45, forearms: 0.45 },
  'good-morning': { hamstrings: 1, spinal_erectors: 0.9, glutes: 0.7, adductors: 0.25, abs: 0.2 },
  'nordic-hamstring-curl': { hamstrings: 1, calves: 0.25, glutes: 0.2, spinal_erectors: 0.15 },
  'glute-ham-raise': { hamstrings: 1, glutes: 0.55, calves: 0.25, spinal_erectors: 0.35 },
  'standing-leg-curl': { hamstrings: 1, calves: 0.15 },
  'dumbbell-hip-thrust': { glutes: 1, hamstrings: 0.4, adductors: 0.25, quads: 0.15 },
  'smith-machine-hip-thrust': { glutes: 1, hamstrings: 0.45, adductors: 0.3, quads: 0.15 },
  'cable-glute-kickback': { glutes: 1, hamstrings: 0.3 },
  'glute-kickback-machine': { glutes: 1, hamstrings: 0.35 },
  'cable-pull-through': { glutes: 1, hamstrings: 0.75, spinal_erectors: 0.45, adductors: 0.25, forearms: 0.15 },
  'cable-hip-adduction': { adductors: 1 },
  'leg-press-calf-raise': { calves: 1 },
  'smith-machine-calf-raise': { calves: 1 },
  'dumbbell-calf-raise': { calves: 1, forearms: 0.15 },
  'tibialis-raise': { calves: 1 },

  // CORE
  crunch: { abs: 1, obliques: 0.25 },
  'leg-raise': { abs: 0.85, hip_flexors: 0.85, obliques: 0.25, quads: 0.25 },
  'cable-crunch': { abs: 1, obliques: 0.25 },
  'hanging-leg-raise': { hip_flexors: 1, abs: 0.8, obliques: 0.25, quads: 0.25, forearms: 0.2 },
  'machine-ab-crunch': { abs: 1, obliques: 0.2 },
  'ab-wheel-rollout': { abs: 1, obliques: 0.3, lats: 0.3, upper_back: 0.2 },
  'cable-woodchopper': { obliques: 1, abs: 0.5, front_delts: 0.3 },
  'russian-twist': { obliques: 1, abs: 0.7, hip_flexors: 0.3 },
  'captains-chair-leg-raise': { abs: 0.9, hip_flexors: 0.85, obliques: 0.25, quads: 0.25 },
  'decline-crunch': { abs: 1, obliques: 0.25, hip_flexors: 0.25 },
  'bicycle-crunch': { abs: 0.9, obliques: 0.8, hip_flexors: 0.3 },
  'dead-bug': { abs: 0.9, obliques: 0.3, hip_flexors: 0.25 },
  'pallof-press': { obliques: 1, abs: 0.55, front_delts: 0.25 },
  'torso-rotation-machine': { obliques: 1, abs: 0.35 },
  'dumbbell-side-bend': { obliques: 1, spinal_erectors: 0.3, abs: 0.25, forearms: 0.2 },
});

function roleForUnit(
  exerciseId: string,
  unitId: MuscleRecoveryUnitId,
): ActivationRole | null {
  const impact = EXERCISE_IMPACT_BY_ID[exerciseId];
  if (!impact) {
    return null;
  }
  if (impact.primaryUnitIds.includes(unitId)) {
    return 'primary';
  }
  if (impact.secondaryUnitIds.includes(unitId)) {
    return 'secondary';
  }
  if (impact.stabilizerUnitIds.includes(unitId)) {
    return 'stabilizer';
  }
  return null;
}

function resolveQuantitativeProfile(exerciseId: string): ResolvedExerciseProfile {
  const impact = EXERCISE_IMPACT_BY_ID[exerciseId];
  const budgets = ACTIVATION_BUDGET_REGISTRY[exerciseId];
  if (!impact || !budgets) {
    throw new Error(`Cannot resolve unregistered quantitative exercise: ${exerciseId}`);
  }

  const unitCoefficients: Record<string, number> = {};
  for (const [budgetId, rawBudget] of Object.entries(budgets)) {
    const budget = rawBudget ?? 0;
    if (!Number.isFinite(budget) || budget < 0) {
      throw new Error(`Invalid ${exerciseId}/${budgetId} activation budget`);
    }
    if (budget === 0) {
      continue;
    }

    const candidates = RECOVERY_UNITS.flatMap((definition) => {
      if (definition.activationBudgetId !== budgetId) {
        return [];
      }
      const role = roleForUnit(exerciseId, definition.id);
      return role ? [{ unitId: definition.id, weight: ROLE_WEIGHTS[role] }] : [];
    });
    const denominator = candidates.reduce((sum, candidate) => sum + candidate.weight, 0);
    if (denominator <= 0) {
      throw new Error(`No role-weighted units resolve ${exerciseId}/${budgetId}`);
    }
    for (const candidate of candidates) {
      unitCoefficients[candidate.unitId] =
        (unitCoefficients[candidate.unitId] ?? 0) +
        budget * (candidate.weight / denominator);
    }
  }

  return Object.freeze({
    exerciseId,
    exerciseName: impact.name,
    classification: 'quantitative',
    activationBudgets: Object.freeze({ ...budgets }),
    unitCoefficients: Object.freeze(unitCoefficients),
    primaryUnitIds: Object.freeze([...impact.primaryUnitIds]),
    registryVersion: ACTIVATION_REGISTRY_VERSION,
  });
}

function resolveQualitativeProfile(exerciseId: string): ResolvedExerciseProfile {
  const impact = EXERCISE_IMPACT_BY_ID[exerciseId];
  if (!impact) {
    throw new Error(`Cannot resolve unknown qualitative exercise: ${exerciseId}`);
  }
  return Object.freeze({
    exerciseId,
    exerciseName: impact.name,
    classification: 'qualitative',
    activationBudgets: Object.freeze({}),
    unitCoefficients: Object.freeze({}),
    primaryUnitIds: Object.freeze([...impact.primaryUnitIds]),
    unsupportedReason:
      impact.qualitativeReason ?? 'This exercise has no quantitative V1 activation profile.',
    registryVersion: ACTIVATION_REGISTRY_VERSION,
  });
}

export const RESOLVED_EXERCISE_PROFILES = Object.freeze(
  Object.fromEntries(
    EXERCISE_IMPACT_GUIDE.map((impact) => [
      impact.id,
      impact.qualitativeOnly
        ? resolveQualitativeProfile(impact.id)
        : resolveQuantitativeProfile(impact.id),
    ]),
  ),
) as Readonly<Record<string, ResolvedExerciseProfile>>;

export function getResolvedExerciseProfile(
  exerciseId: string,
): ResolvedExerciseProfile | null {
  return RESOLVED_EXERCISE_PROFILES[exerciseId] ?? null;
}

export function isQuantitativelySupportedExercise(exerciseId: string): boolean {
  return getResolvedExerciseProfile(exerciseId)?.classification === 'quantitative';
}

export function validateActivationRegistry(tolerance = 1e-10): readonly string[] {
  const issues: string[] = [];
  for (const impact of EXERCISE_IMPACT_GUIDE) {
    const profile = RESOLVED_EXERCISE_PROFILES[impact.id];
    if (!profile) {
      issues.push(`missing_profile:${impact.id}`);
      continue;
    }
    for (const unitId of Object.keys(profile.unitCoefficients)) {
      if (!RECOVERY_UNIT_BY_ID[unitId]) {
        issues.push(`unknown_unit:${impact.id}:${unitId}`);
      }
    }
    for (const [budgetId, budget] of Object.entries(profile.activationBudgets)) {
      const resolved = Object.entries(profile.unitCoefficients).reduce(
        (sum, [unitId, coefficient]) =>
          RECOVERY_UNIT_BY_ID[unitId]?.activationBudgetId === budgetId
            ? sum + coefficient
            : sum,
        0,
      );
      if (Math.abs(resolved - (budget ?? 0)) > tolerance) {
        issues.push(`budget_mismatch:${impact.id}:${budgetId}`);
      }
    }
  }
  return Object.freeze(issues);
}

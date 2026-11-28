import { EXERCISE_LIBRARY } from '../exerciseLibrary';
import { EXERCISE_IMPACT_BY_ID } from '../recovery/exerciseImpactGuide';
import type { MuscleRecoveryUnitId } from '../recovery/types';
import type { EquipmentType, Exercise, MuscleGroup } from '../trainingTypes';
import { CORE_CARDIO_FORM_CATALOG } from './catalog/coreCardioFormCatalog';
import { LEGS_FORM_CATALOG } from './catalog/legsFormCatalog';
import { PULL_FORM_CATALOG } from './catalog/pullFormCatalog';
import { PUSH_FORM_CATALOG } from './catalog/pushFormCatalog';
import {
  buildCustomExerciseFormGuide,
  inferCustomPrimaryUnitIds,
} from './customFallback';
import {
  buildExerciseScene,
  type BuildExerciseSceneInput,
} from './kinematics/archetypes';
import { unitIdsToBodyZones } from './kinematics/mannequin';
import type {
  BodyMuscleZoneId,
  ExerciseFormGuide,
  ExerciseSvgScene,
  ResolvedExerciseFormGuide,
} from './types';

export * from './types';
export { buildExerciseScene, type BuildExerciseSceneInput };
export { unitIdsToBodyZones };
export { buildCustomExerciseFormGuide, inferCustomPrimaryUnitIds };
export { PUSH_FORM_CATALOG };
export { PULL_FORM_CATALOG };
export { LEGS_FORM_CATALOG };
export { CORE_CARDIO_FORM_CATALOG };

export const EXERCISE_FORM_CATALOG: Readonly<
  Record<string, ExerciseFormGuide>
> = Object.freeze({
  ...PUSH_FORM_CATALOG,
  ...PULL_FORM_CATALOG,
  ...LEGS_FORM_CATALOG,
  ...CORE_CARDIO_FORM_CATALOG,
});

const EQUIPMENT_DISPLAY_LABELS: Readonly<Record<EquipmentType, string>> = {
  barbell: 'Barbell',
  dumbbell: 'Dumbbell',
  cable: 'Cable',
  machine: 'Machine',
  bodyweight: 'Bodyweight',
};

const MUSCLE_GROUP_DISPLAY_LABELS: Readonly<Record<MuscleGroup, string>> = {
  push: 'Push',
  pull: 'Pull',
  legs: 'Legs',
  core: 'Core',
  cardio: 'Cardio',
};

function formatEquipmentLabel(equipment: EquipmentType): string {
  return EQUIPMENT_DISPLAY_LABELS[equipment] ?? 'Bodyweight';
}

function formatMuscleGroupLabel(muscleGroup: MuscleGroup): string {
  return MUSCLE_GROUP_DISPLAY_LABELS[muscleGroup] ?? 'Full Body';
}

export function resolveExerciseFormGuide(
  exercise: Exercise,
): ResolvedExerciseFormGuide {
  const catalogGuide = EXERCISE_FORM_CATALOG[exercise.id];
  const isCustomFallback = !catalogGuide;
  const guide = catalogGuide ?? buildCustomExerciseFormGuide(exercise);

  const impact = EXERCISE_IMPACT_BY_ID[exercise.id];
  const primaryUnitIds: readonly MuscleRecoveryUnitId[] = impact
    ? impact.primaryUnitIds
    : inferCustomPrimaryUnitIds(exercise);
  const secondaryUnitIds: readonly MuscleRecoveryUnitId[] = impact
    ? impact.secondaryUnitIds
    : [];
  const stabilizerUnitIds: readonly MuscleRecoveryUnitId[] = impact
    ? impact.stabilizerUnitIds
    : [];

  const primaryZones: readonly BodyMuscleZoneId[] =
    unitIdsToBodyZones(primaryUnitIds);
  const primaryZoneSet = new Set<BodyMuscleZoneId>(primaryZones);
  const secondaryZones: readonly BodyMuscleZoneId[] = unitIdsToBodyZones(
    secondaryUnitIds,
  ).filter((zone) => !primaryZoneSet.has(zone));

  const trimmedPrimary = exercise.primaryMuscle?.trim();

  return {
    ...guide,
    exerciseName: exercise.name,
    primaryMuscleLabel:
      trimmedPrimary && trimmedPrimary.length > 0
        ? trimmedPrimary
        : formatMuscleGroupLabel(exercise.muscleGroup),
    equipmentLabel: formatEquipmentLabel(exercise.equipment),
    primaryUnitIds,
    secondaryUnitIds,
    stabilizerUnitIds,
    primaryZones,
    secondaryZones,
    isCustomFallback,
  };
}

const EMOJI_PATTERN = /[\p{Extended_Pictographic}]/u;

function hasEmoji(text: string): boolean {
  return EMOJI_PATTERN.test(text);
}

function validateStringList(
  id: string,
  field: string,
  items: readonly string[],
  minLength: number,
  errors: string[],
): void {
  if (items.length < minLength) {
    errors.push(
      `${id}: expected at least ${minLength} ${field} entries, got ${items.length}`,
    );
  }
  items.forEach((item, index) => {
    if (typeof item !== 'string' || item.trim().length === 0) {
      errors.push(`${id}: ${field}[${index}] is empty`);
    } else if (hasEmoji(item)) {
      errors.push(`${id}: ${field}[${index}] contains an emoji character`);
    }
  });
}

function inspectSceneNumbers(scene: ExerciseSvgScene): string | null {
  const groups = [
    scene.gridLines,
    scene.equipmentBack,
    scene.bodyPaths,
    scene.muscleGlowPaths,
    scene.equipmentFront,
    scene.trajectoryPaths,
  ];
  for (const group of groups) {
    for (const el of group) {
      if (el.kind === 'path') {
        if (
          !el.d ||
          el.d.includes('NaN') ||
          el.d.includes('Infinity') ||
          el.d.includes('undefined')
        ) {
          return `invalid path d in ${el.key}`;
        }
        if (el.strokeWidth !== undefined && !Number.isFinite(el.strokeWidth)) {
          return `non-finite strokeWidth in ${el.key}`;
        }
        if (el.opacity !== undefined && !Number.isFinite(el.opacity)) {
          return `non-finite opacity in ${el.key}`;
        }
      } else if (el.kind === 'circle') {
        if (
          !Number.isFinite(el.cx) ||
          !Number.isFinite(el.cy) ||
          !Number.isFinite(el.r)
        ) {
          return `non-finite circle geometry in ${el.key}`;
        }
      } else {
        if (
          !Number.isFinite(el.x1) ||
          !Number.isFinite(el.y1) ||
          !Number.isFinite(el.x2) ||
          !Number.isFinite(el.y2) ||
          !Number.isFinite(el.strokeWidth)
        ) {
          return `non-finite line geometry in ${el.key}`;
        }
      }
    }
  }
  return null;
}

export function validateFormCatalog(): readonly string[] {
  const errors: string[] = [];
  const libraryIds = Object.keys(EXERCISE_LIBRARY);
  const catalogIds = Object.keys(EXERCISE_FORM_CATALOG);
  const librarySet = new Set(libraryIds);
  const catalogSet = new Set(catalogIds);

  for (const id of libraryIds) {
    if (!catalogSet.has(id)) {
      errors.push(`Missing form guide in EXERCISE_FORM_CATALOG for "${id}"`);
    }
  }

  for (const id of catalogIds) {
    if (!librarySet.has(id)) {
      errors.push(
        `Unexpected form guide "${id}" in EXERCISE_FORM_CATALOG not present in EXERCISE_LIBRARY`,
      );
    }
  }

  for (const id of catalogIds) {
    const guide = EXERCISE_FORM_CATALOG[id];
    if (!guide) continue;

    if (guide.exerciseId !== id) {
      errors.push(
        `${id}: guide.exerciseId "${guide.exerciseId}" does not match catalog key`,
      );
    }
    if (hasEmoji(guide.exerciseId)) {
      errors.push(`${id}: exerciseId contains an emoji character`);
    }

    if (typeof guide.tempo !== 'string' || guide.tempo.trim().length === 0) {
      errors.push(`${id}: tempo must be a non-empty string`);
    } else if (hasEmoji(guide.tempo)) {
      errors.push(`${id}: tempo contains an emoji character`);
    }

    if (
      typeof guide.breathing !== 'string' ||
      guide.breathing.trim().length === 0
    ) {
      errors.push(`${id}: breathing must be a non-empty string`);
    } else if (hasEmoji(guide.breathing)) {
      errors.push(`${id}: breathing contains an emoji character`);
    }

    validateStringList(id, 'setup', guide.setup, 2, errors);
    validateStringList(id, 'execution', guide.execution, 3, errors);
    validateStringList(id, 'cues', guide.cues, 2, errors);
    validateStringList(id, 'mistakes', guide.mistakes, 2, errors);

    const exercise = EXERCISE_LIBRARY[id];
    const resolved = exercise ? resolveExerciseFormGuide(exercise) : null;
    const primaryZones = resolved ? resolved.primaryZones : [];
    const secondaryZones = resolved ? resolved.secondaryZones : [];

    for (const phase of [0, 0.5, 1] as const) {
      try {
        const scene = buildExerciseScene({
          archetype: guide.archetype,
          params: guide.params,
          phase,
          primaryZones,
          secondaryZones,
        });
        const sceneError = inspectSceneNumbers(scene);
        if (sceneError) {
          errors.push(`${id} (phase=${phase}): ${sceneError}`);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        errors.push(`${id} (phase=${phase}): scene threw error: ${msg}`);
      }
    }
  }

  return errors;
}

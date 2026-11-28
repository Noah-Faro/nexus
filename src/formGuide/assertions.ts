import { EXERCISE_LIBRARY } from '../exerciseLibrary';
import { isQuantitativelySupportedExercise } from '../recovery/activationRegistry';
import type { EquipmentType, Exercise, MuscleGroup } from '../trainingTypes';
import {
  buildExerciseScene,
  EXERCISE_FORM_CATALOG,
  resolveExerciseFormGuide,
  validateFormCatalog,
} from './index';
import {
  MOVEMENT_ARCHETYPE_IDS,
  type ExerciseFormGuide,
  type ExerciseSvgScene,
  type MovementArchetypeId,
} from './types';

const STAGE_WIDTH = 240;
const STAGE_HEIGHT = 210;
const PHASES_5 = [0, 0.25, 0.5, 0.75, 1.0] as const;
const PHASES_3 = [0, 0.5, 1] as const;
const EMOJI_PATTERN = /[\p{Extended_Pictographic}]/u;

const POSTERIOR_CHAIN_EXERCISE_IDS = [
  'back-extension',
  'back-extension-machine',
  'reverse-hyperextension',
  'lat-pulldown',
  'barbell-row',
  'leg-curl',
  'seated-cable-row',
  'face-pull',
  'hip-thrust',
  'deadlift',
  'romanian-deadlift',
  'standing-calf-raise',
] as const;

const ANTERIOR_EXERCISE_IDS = [
  'bench-press',
  'squat',
  'leg-extension',
  'bicep-curl',
  'crunch',
  'tibialis-raise',
] as const;

const MUSCLE_GROUPS: readonly MuscleGroup[] = [
  'push',
  'pull',
  'legs',
  'core',
  'cardio',
];

const EQUIPMENT_TYPES: readonly EquipmentType[] = [
  'barbell',
  'dumbbell',
  'cable',
  'machine',
  'bodyweight',
];

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(`Form guide assertion failed: ${message}`);
  }
}

function assertNoEmoji(label: string, value: string): void {
  assert(
    !EMOJI_PATTERN.test(value),
    `${label} contains disallowed emoji character: "${value}"`,
  );
}

function assertNonEmptyStringArray(
  label: string,
  items: readonly string[],
  minLength: number,
): void {
  assert(
    items.length >= minLength,
    `${label} expected at least ${minLength} items, got ${items.length}`,
  );
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    assert(
      typeof item === 'string' && item.trim().length > 0,
      `${label}[${i}] must be a non-empty string`,
    );
    assertNoEmoji(`${label}[${i}]`, item);
  }
}

function assertSceneGeometryValid(
  context: string,
  scene: ExerciseSvgScene,
): void {
  assert(
    scene.viewBox === '0 0 240 210',
    `${context}: unexpected viewBox "${scene.viewBox}"`,
  );

  const groups: ReadonlyArray<
    readonly [string, readonly (ExerciseSvgScene['equipmentBack'][number])[]]
  > = [
    ['gridLines', scene.gridLines],
    ['equipmentBack', scene.equipmentBack],
    ['bodyPaths', scene.bodyPaths],
    ['muscleGlowPaths', scene.muscleGlowPaths],
    ['equipmentFront', scene.equipmentFront],
    ['trajectoryPaths', scene.trajectoryPaths],
  ];

  for (const [groupName, elements] of groups) {
    const seenKeys = new Set<string>();
    for (const el of elements) {
      assert(
        typeof el.key === 'string' && el.key.length > 0,
        `${context} (${groupName}): element has empty key`,
      );
      assert(
        !seenKeys.has(el.key),
        `${context} (${groupName}): duplicate element key "${el.key}"`,
      );
      seenKeys.add(el.key);

      if (el.kind === 'path') {
        assert(
          typeof el.d === 'string' && el.d.trim().length > 0,
          `${context} (${groupName}/${el.key}): path d is empty`,
        );
        assert(
          !el.d.includes('NaN') &&
            !el.d.includes('Infinity') &&
            !el.d.includes('undefined'),
          `${context} (${groupName}/${el.key}): path d contains invalid token: ${el.d}`,
        );
        if (el.strokeWidth !== undefined) {
          assert(
            Number.isFinite(el.strokeWidth),
            `${context} (${groupName}/${el.key}): non-finite strokeWidth`,
          );
        }
        if (el.opacity !== undefined) {
          assert(
            Number.isFinite(el.opacity),
            `${context} (${groupName}/${el.key}): non-finite opacity`,
          );
        }
      } else if (el.kind === 'circle') {
        assert(
          Number.isFinite(el.cx) &&
            Number.isFinite(el.cy) &&
            Number.isFinite(el.r),
          `${context} (${groupName}/${el.key}): non-finite circle geometry`,
        );
        assert(
          el.cx >= 0 &&
            el.cx <= STAGE_WIDTH &&
            el.cy >= 0 &&
            el.cy <= STAGE_HEIGHT,
          `${context} (${groupName}/${el.key}): circle center (${el.cx}, ${el.cy}) outside 0..${STAGE_WIDTH} x 0..${STAGE_HEIGHT}`,
        );
        assert(
          el.r > 0,
          `${context} (${groupName}/${el.key}): circle radius must be > 0, got ${el.r}`,
        );
      } else {
        assert(
          Number.isFinite(el.x1) &&
            Number.isFinite(el.y1) &&
            Number.isFinite(el.x2) &&
            Number.isFinite(el.y2) &&
            Number.isFinite(el.strokeWidth),
          `${context} (${groupName}/${el.key}): non-finite line geometry`,
        );
        assert(
          el.x1 >= 0 &&
            el.x1 <= STAGE_WIDTH &&
            el.x2 >= 0 &&
            el.x2 <= STAGE_WIDTH &&
            el.y1 >= 0 &&
            el.y1 <= STAGE_HEIGHT &&
            el.y2 >= 0 &&
            el.y2 <= STAGE_HEIGHT,
          `${context} (${groupName}/${el.key}): line (${el.x1}, ${el.y1}) -> (${el.x2}, ${el.y2}) outside 0..${STAGE_WIDTH} x 0..${STAGE_HEIGHT}`,
        );
      }
    }
  }
}

function assertGuideMetadataValid(id: string, guide: ExerciseFormGuide): void {
  const archetypeSet = new Set<string>(MOVEMENT_ARCHETYPE_IDS);
  assert(
    archetypeSet.has(guide.archetype),
    `${id}: invalid archetype "${guide.archetype}"`,
  );
  assert(
    typeof guide.tempo === 'string' && guide.tempo.trim().length > 0,
    `${id}: tempo must be non-empty`,
  );
  assertNoEmoji(`${id}.tempo`, guide.tempo);

  assert(
    typeof guide.breathing === 'string' && guide.breathing.trim().length > 0,
    `${id}: breathing must be non-empty`,
  );
  assertNoEmoji(`${id}.breathing`, guide.breathing);

  assertNonEmptyStringArray(`${id}.setup`, guide.setup, 2);
  assertNonEmptyStringArray(`${id}.execution`, guide.execution, 3);
  assertNonEmptyStringArray(`${id}.cues`, guide.cues, 2);
  assertNonEmptyStringArray(`${id}.mistakes`, guide.mistakes, 2);
}

export function runFormGuideAssertions(): void {
  // 1. Exact 1:1 Parity (176 exercises)
  const libraryIds = Object.keys(EXERCISE_LIBRARY).sort();
  const catalogIds = Object.keys(EXERCISE_FORM_CATALOG).sort();
  assert(
    libraryIds.length === 176,
    `Expected 176 exercises in EXERCISE_LIBRARY, got ${libraryIds.length}`,
  );
  assert(
    catalogIds.length === 176,
    `Expected 176 guides in EXERCISE_FORM_CATALOG, got ${catalogIds.length}`,
  );
  for (let i = 0; i < libraryIds.length; i += 1) {
    assert(
      libraryIds[i] === catalogIds[i],
      `Library/catalog parity mismatch at index ${i}: "${libraryIds[i]}" vs "${catalogIds[i]}"`,
    );
  }

  // 2. Schema, Length & Zero-Emoji Validation + 30 Archetypes Coverage
  const catalogIssues = validateFormCatalog();
  assert(
    catalogIssues.length === 0,
    `validateFormCatalog() returned ${catalogIssues.length} issue(s): ${catalogIssues.slice(0, 5).join('; ')}`,
  );

  assert(
    MOVEMENT_ARCHETYPE_IDS.length === 30,
    `Expected 30 MOVEMENT_ARCHETYPE_IDS, got ${MOVEMENT_ARCHETYPE_IDS.length}`,
  );

  const usedArchetypes = new Set<MovementArchetypeId>();
  for (const id of catalogIds) {
    const guide = EXERCISE_FORM_CATALOG[id];
    assert(guide != null, `Missing catalog entry for "${id}"`);
    assertGuideMetadataValid(id, guide);
    usedArchetypes.add(guide.archetype);
  }

  for (const archetype of MOVEMENT_ARCHETYPE_IDS) {
    assert(
      usedArchetypes.has(archetype),
      `Archetype "${archetype}" is not used by any exercise in EXERCISE_FORM_CATALOG`,
    );
    for (const phase of PHASES_5) {
      const scene = buildExerciseScene({
        archetype,
        phase,
        primaryZones: ['chest', 'quads', 'lats'],
        secondaryZones: ['front_delts', 'glutes'],
      });
      assertSceneGeometryValid(`archetype:${archetype}@${phase}`, scene);
    }
  }

  // 3. Full 176-Exercise x 5-Phase Scene Geometry Checks
  for (const id of libraryIds) {
    const exercise = EXERCISE_LIBRARY[id];
    const resolved = resolveExerciseFormGuide(exercise);
    assert(
      resolved.isCustomFallback === false,
      `${id}: expected isCustomFallback === false for library exercise`,
    );

    const isQuantitative = isQuantitativelySupportedExercise(id);

    for (const phase of PHASES_5) {
      const scene = buildExerciseScene({
        archetype: resolved.archetype,
        params: resolved.params,
        phase,
        primaryZones: resolved.primaryZones,
        secondaryZones: resolved.secondaryZones,
      });
      assertSceneGeometryValid(`${id}@${phase}`, scene);

      if (isQuantitative && resolved.primaryZones.length > 0) {
        assert(
          scene.muscleGlowPaths.length > 0,
          `${id}@${phase}: quantitative exercise with primaryZones [${resolved.primaryZones.join(', ')}] produced 0 muscleGlowPaths`,
        );
      }
    }
  }

  // 4. Dominant View Alignment
  for (const id of POSTERIOR_CHAIN_EXERCISE_IDS) {
    const exercise = EXERCISE_LIBRARY[id];
    assert(exercise != null, `Missing posterior exercise "${id}"`);
    const resolved = resolveExerciseFormGuide(exercise);
    assert(
      resolved.dominantView === 'back',
      `${id}: expected dominantView === 'back', got "${String(resolved.dominantView)}"`,
    );
  }

  for (const id of ANTERIOR_EXERCISE_IDS) {
    const exercise = EXERCISE_LIBRARY[id];
    assert(exercise != null, `Missing anterior exercise "${id}"`);
    const resolved = resolveExerciseFormGuide(exercise);
    assert(
      resolved.dominantView === 'front',
      `${id}: expected dominantView === 'front', got "${String(resolved.dominantView)}"`,
    );
  }

  // 5. Custom Exercise Fallback Checks (isCustom: true)
  const customExercises: Exercise[] = [];

  for (const muscleGroup of MUSCLE_GROUPS) {
    for (const equipment of EQUIPMENT_TYPES) {
      customExercises.push({
        id: `custom-${muscleGroup}-${equipment}`,
        name: `Custom ${muscleGroup} ${equipment}`,
        muscleGroup,
        equipment,
        incrementStep: equipment === 'dumbbell' ? 1 : 2.5,
        isCustom: true,
        weightUnit: 'kg',
        trackingType: muscleGroup === 'cardio' ? 'time_distance' : 'weight_reps',
      });
    }
  }

  const keywordCases: ReadonlyArray<{
    exercise: Exercise;
    expectedArchetype: MovementArchetypeId;
    expectedImplement?: string;
    expectedVariant?: string;
    expectedDominantView?: 'front' | 'back';
  }> = [
    {
      exercise: {
        id: 'custom-kw-smith-incline',
        name: 'Incline Smith Press',
        muscleGroup: 'push',
        primaryMuscle: 'Chest',
        equipment: 'machine',
        incrementStep: 2.5,
        isCustom: true,
        weightUnit: 'kg',
        trackingType: 'weight_reps',
      },
      expectedArchetype: 'horizontal_press',
      expectedImplement: 'smith',
      expectedDominantView: 'front',
    },
    {
      exercise: {
        id: 'custom-kw-pendlay-row',
        name: 'Pendlay Custom Row',
        muscleGroup: 'pull',
        primaryMuscle: 'Back',
        equipment: 'barbell',
        incrementStep: 2.5,
        isCustom: true,
        weightUnit: 'kg',
        trackingType: 'weight_reps',
      },
      expectedArchetype: 'horizontal_row',
      expectedImplement: 'barbell',
      expectedDominantView: 'back',
    },
    {
      exercise: {
        id: 'custom-kw-hack-squat',
        name: 'Hack Custom Squat',
        muscleGroup: 'legs',
        primaryMuscle: 'Quads',
        equipment: 'machine',
        incrementStep: 5,
        isCustom: true,
        weightUnit: 'kg',
        trackingType: 'weight_reps',
      },
      expectedArchetype: 'squat_pattern',
      expectedImplement: 'machine',
      expectedVariant: 'hack',
      expectedDominantView: 'front',
    },
    {
      exercise: {
        id: 'custom-kw-ab-wheel',
        name: 'Ab Wheel Custom',
        muscleGroup: 'core',
        primaryMuscle: 'Abs',
        equipment: 'bodyweight',
        incrementStep: 1,
        isCustom: true,
        weightUnit: 'kg',
        trackingType: 'weight_reps',
      },
      expectedArchetype: 'anti_extension_core',
      expectedVariant: 'ab_wheel',
      expectedDominantView: 'front',
    },
    {
      exercise: {
        id: 'custom-kw-rowing-sprint',
        name: 'Rowing Sprint',
        muscleGroup: 'cardio',
        primaryMuscle: 'Cardio',
        equipment: 'machine',
        incrementStep: 100,
        isCustom: true,
        weightUnit: 'kg',
        trackingType: 'time_distance',
      },
      expectedArchetype: 'cardio_erg_station',
      expectedVariant: 'rowing',
      expectedDominantView: 'back',
    },
  ];

  for (const kw of keywordCases) {
    customExercises.push(kw.exercise);
  }

  const keywordById = new Map(keywordCases.map((kw) => [kw.exercise.id, kw]));

  for (const customEx of customExercises) {
    const resolved = resolveExerciseFormGuide(customEx);
    assert(
      resolved.isCustomFallback === true,
      `${customEx.id}: expected isCustomFallback === true`,
    );
    assert(
      resolved.primaryUnitIds.length > 0,
      `${customEx.id}: expected primaryUnitIds.length > 0`,
    );
    assert(
      resolved.primaryZones.length > 0,
      `${customEx.id}: expected primaryZones.length > 0`,
    );
    assertGuideMetadataValid(customEx.id, resolved);

    const kw = keywordById.get(customEx.id);
    if (kw) {
      assert(
        resolved.archetype === kw.expectedArchetype,
        `${customEx.id}: expected archetype "${kw.expectedArchetype}", got "${resolved.archetype}"`,
      );
      if (kw.expectedImplement) {
        assert(
          resolved.params?.implement === kw.expectedImplement,
          `${customEx.id}: expected implement "${kw.expectedImplement}", got "${String(resolved.params?.implement)}"`,
        );
      }
      if (kw.expectedVariant) {
        assert(
          resolved.params?.variant === kw.expectedVariant,
          `${customEx.id}: expected variant "${kw.expectedVariant}", got "${String(resolved.params?.variant)}"`,
        );
      }
      if (kw.expectedDominantView) {
        assert(
          resolved.dominantView === kw.expectedDominantView,
          `${customEx.id}: expected dominantView "${kw.expectedDominantView}", got "${String(resolved.dominantView)}"`,
        );
      }
    }

    for (const phase of PHASES_3) {
      const scene = buildExerciseScene({
        archetype: resolved.archetype,
        params: resolved.params,
        phase,
        primaryZones: resolved.primaryZones,
        secondaryZones: resolved.secondaryZones,
      });
      assertSceneGeometryValid(`custom:${customEx.id}@${phase}`, scene);
    }
  }
}

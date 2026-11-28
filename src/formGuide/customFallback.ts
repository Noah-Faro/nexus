import type { MuscleRecoveryUnitId } from '../recovery/types';
import type { EquipmentType, Exercise } from '../trainingTypes';
import type {
  ArchetypeVariantParams,
  ExerciseFormGuide,
  MovementArchetypeId,
} from './types';

const PRIMARY_MUSCLE_TO_UNITS: Readonly<
  Record<string, readonly MuscleRecoveryUnitId[]>
> = {
  chest: ['upper_chest', 'lower_chest'],
  pecs: ['upper_chest', 'lower_chest'],
  pectorals: ['upper_chest', 'lower_chest'],
  shoulders: ['anterior_deltoid', 'lateral_deltoid'],
  delts: ['anterior_deltoid', 'lateral_deltoid'],
  deltoids: ['anterior_deltoid', 'lateral_deltoid'],
  triceps: [
    'triceps_long_head',
    'triceps_lateral_head',
    'triceps_medial_head',
  ],
  lats: ['latissimus_dorsi', 'teres_major'],
  back: ['latissimus_dorsi', 'rhomboid', 'middle_trapezius', 'teres_major'],
  'upper back': ['rhomboid', 'middle_trapezius', 'lower_trapezius'],
  'lower back': ['lower_erector_spinae', 'upper_erector_spinae'],
  erectors: ['lower_erector_spinae', 'upper_erector_spinae'],
  'rear delts': ['posterior_deltoid', 'infraspinatus', 'teres_minor'],
  traps: ['upper_trapezius', 'middle_trapezius'],
  biceps: ['biceps_long_head', 'biceps_short_head', 'brachialis'],
  forearms: ['forearm_flexors', 'forearm_extensors', 'brachioradialis'],
  quads: [
    'rectus_femoris',
    'vastus_lateralis',
    'vastus_medialis',
    'vastus_intermedius',
  ],
  quadriceps: [
    'rectus_femoris',
    'vastus_lateralis',
    'vastus_medialis',
    'vastus_intermedius',
  ],
  hamstrings: [
    'biceps_femoris_long_head',
    'biceps_femoris_short_head',
    'semitendinosus',
    'semimembranosus',
  ],
  glutes: ['gluteus_maximus', 'gluteus_medius'],
  adductors: ['adductor_longus', 'adductor_magnus', 'gracilis'],
  calves: ['gastrocnemius_medial_head', 'gastrocnemius_lateral_head', 'soleus'],
  tibialis: ['tibialis_anterior'],
  abs: ['upper_abs', 'lower_abs'],
  core: ['upper_abs', 'lower_abs', 'upper_oblique', 'lower_oblique'],
  obliques: ['upper_oblique', 'lower_oblique'],
  cardio: [
    'rectus_femoris',
    'vastus_lateralis',
    'gluteus_maximus',
    'gastrocnemius_medial_head',
    'soleus',
  ],
  'full body': [
    'rectus_femoris',
    'vastus_lateralis',
    'gluteus_maximus',
    'upper_chest',
    'latissimus_dorsi',
    'upper_abs',
    'lower_abs',
  ],
};

const MUSCLE_GROUP_TO_UNITS: Readonly<
  Record<Exercise['muscleGroup'], readonly MuscleRecoveryUnitId[]>
> = {
  push: ['upper_chest', 'lower_chest', 'anterior_deltoid', 'triceps_long_head'],
  pull: ['latissimus_dorsi', 'rhomboid', 'middle_trapezius', 'biceps_long_head'],
  legs: [
    'rectus_femoris',
    'vastus_lateralis',
    'gluteus_maximus',
    'biceps_femoris_long_head',
  ],
  core: ['upper_abs', 'lower_abs', 'upper_oblique', 'lower_oblique'],
  cardio: [
    'rectus_femoris',
    'vastus_lateralis',
    'gluteus_maximus',
    'gastrocnemius_medial_head',
    'soleus',
  ],
};

export function inferCustomPrimaryUnitIds(
  exercise: Exercise,
): MuscleRecoveryUnitId[] {
  const normalized = (exercise.primaryMuscle ?? '').trim().toLowerCase();
  const mapped = PRIMARY_MUSCLE_TO_UNITS[normalized];
  if (mapped && mapped.length > 0) {
    return [...mapped];
  }
  const groupMapped = MUSCLE_GROUP_TO_UNITS[exercise.muscleGroup];
  return [...(groupMapped ?? MUSCLE_GROUP_TO_UNITS.push)];
}

type ImplementKind = NonNullable<ArchetypeVariantParams['implement']>;

const EQUIPMENT_LABELS: Readonly<Record<EquipmentType, string>> = {
  barbell: 'barbell',
  dumbbell: 'dumbbell',
  cable: 'cable',
  machine: 'machine',
  bodyweight: 'bodyweight',
};

function resolveImplement(
  equipment: EquipmentType,
  nameLower: string,
): ImplementKind {
  if (nameLower.includes('smith')) return 'smith';
  if (nameLower.includes('ez-bar') || nameLower.includes('ez bar')) {
    return 'ez_bar';
  }
  return equipment;
}

function hasAny(text: string, keywords: readonly string[]): boolean {
  return keywords.some((kw) => text.includes(kw));
}

interface ArchetypeClassification {
  archetype: MovementArchetypeId;
  params: ArchetypeVariantParams;
  dominantView: 'front' | 'back';
  family:
    | 'press_horizontal'
    | 'press_vertical'
    | 'pushup'
    | 'fly'
    | 'dip'
    | 'raise'
    | 'tricep'
    | 'pull_vertical'
    | 'row'
    | 'curl'
    | 'shrug'
    | 'back_hinge'
    | 'squat'
    | 'lunge'
    | 'hinge'
    | 'thrust'
    | 'leg_iso'
    | 'calf'
    | 'core_flex'
    | 'core_plank'
    | 'core_rotate'
    | 'cardio_stride'
    | 'cardio_erg';
}

function classifyCustomExercise(exercise: Exercise): ArchetypeClassification {
  const name = exercise.name.toLowerCase();
  const primary = (exercise.primaryMuscle ?? '').toLowerCase();
  const implement = resolveImplement(exercise.equipment, name);

  // Cardio & conditioning hints (or trackingType)
  if (
    exercise.muscleGroup === 'cardio' ||
    exercise.trackingType === 'time_distance'
  ) {
    if (hasAny(name, ['bike', 'cycle', 'cycling', 'spin'])) {
      return {
        archetype: 'cardio_erg_station',
        params: {
          implement: 'machine',
          variant: name.includes('air') || name.includes('assault') ? 'air_bike' : 'bike',
        },
        dominantView: 'front',
        family: 'cardio_erg',
      };
    }
    if (hasAny(name, ['row', 'erg', 'ski', 'swim'])) {
      const variant = name.includes('ski')
        ? 'skierg'
        : name.includes('swim')
          ? 'swimming'
          : 'rowing';
      return {
        archetype: 'cardio_erg_station',
        params: { implement, variant },
        dominantView: 'back',
        family: 'cardio_erg',
      };
    }
    const locVariant = name.includes('stair')
      ? 'stairs'
      : name.includes('sled')
        ? 'sled'
        : name.includes('rope')
          ? name.includes('jump')
            ? 'jump_rope'
            : 'ropes'
          : name.includes('incline')
            ? 'incline'
            : 'run';
    return {
      archetype: 'cardio_locomotion',
      params: {
        implement,
        variant: locVariant,
        benchAngleDeg: name.includes('incline') ? 10 : 0,
      },
      dominantView: name.includes('incline') ? 'back' : 'front',
      family: 'cardio_stride',
    };
  }

  // Core hints
  if (
    exercise.muscleGroup === 'core' ||
    primary.includes('abs') ||
    primary.includes('oblique') ||
    hasAny(name, ['plank', 'crunch', 'sit-up', 'situp', 'dead bug', 'pallof', 'twist', 'chop', 'rollout'])
  ) {
    if (hasAny(name, ['plank', 'rollout', 'ab wheel', 'hollow'])) {
      return {
        archetype: 'anti_extension_core',
        params: {
          implement: 'bodyweight',
          variant: name.includes('wheel') || name.includes('rollout')
            ? 'ab_wheel'
            : name.includes('side')
              ? 'side_plank'
              : 'plank',
        },
        dominantView: 'front',
        family: 'core_plank',
      };
    }
    if (hasAny(name, ['twist', 'chop', 'pallof', 'rotation', 'side bend', 'oblique'])) {
      const variant = name.includes('chop')
        ? 'woodchopper'
        : name.includes('twist')
          ? 'russian_twist'
          : 'pallof';
      return {
        archetype: 'rotation_anti_rotation',
        params: { implement, variant },
        dominantView: 'front',
        family: 'core_rotate',
      };
    }
    if (hasAny(name, ['leg raise', 'knee raise', 'dead bug', 'hanging'])) {
      const hanging = name.includes('hanging') || name.includes('chair');
      return {
        archetype: 'leg_raise_core',
        params: {
          implement,
          stance: hanging ? 'hanging' : 'supine',
          variant: hanging ? 'knee_raise' : 'lying',
        },
        dominantView: 'front',
        family: 'core_flex',
      };
    }
    return {
      archetype: 'spinal_flexion_core',
      params: {
        implement,
        variant: name.includes('decline') ? 'decline' : 'crunch',
      },
      dominantView: 'front',
      family: 'core_flex',
    };
  }

  // Lower-body hints
  if (hasAny(name, ['calf', 'calves', 'tibialis'])) {
    return {
      archetype: 'ankle_calf_tibialis',
      params: {
        implement,
        stance: name.includes('seated') ? 'seated' : 'standard',
        variant: name.includes('tibialis')
          ? 'tibialis'
          : name.includes('seated')
            ? 'seated'
            : 'standing',
      },
      dominantView: name.includes('tibialis') ? 'front' : 'back',
      family: 'calf',
    };
  }
  if (hasAny(name, ['lunge', 'split squat', 'step-up', 'step up'])) {
    return {
      archetype: 'lunge_split_step',
      params: {
        implement,
        stance: 'split',
        variant: name.includes('bulgarian')
          ? 'bulgarian'
          : name.includes('step')
            ? 'step_up'
            : 'lunge',
      },
      dominantView: 'front',
      family: 'lunge',
    };
  }
  if (hasAny(name, ['deadlift', 'rdl', 'swing', 'hinge'])) {
    return {
      archetype: 'floor_hip_hinge',
      params: {
        implement,
        stance: name.includes('sumo') ? 'wide_sumo' : 'standard',
        variant: name.includes('swing') ? 'kb_swing' : 'rdl',
      },
      dominantView: 'back',
      family: 'hinge',
    };
  }
  if (
    hasAny(name, ['hip thrust', 'glute bridge', 'kickback']) &&
    !(
      name.includes('kickback') &&
      (primary.includes('tricep') || exercise.muscleGroup === 'push')
    )
  ) {
    return {
      archetype: 'hip_thrust_kickback',
      params: {
        implement,
        variant: name.includes('kickback') ? 'kickback' : 'hip_thrust',
      },
      dominantView: 'back',
      family: 'thrust',
    };
  }
  if (hasAny(name, ['leg press'])) {
    return {
      archetype: 'leg_press_sled',
      params: { implement: 'machine' },
      dominantView: 'front',
      family: 'squat',
    };
  }
  if (hasAny(name, ['abduct', 'adduct'])) {
    return {
      archetype: 'hip_abduction_adduction',
      params: {
        implement,
        variant: name.includes('adduct') ? 'adduction' : 'abduction',
      },
      dominantView: name.includes('adduct') ? 'front' : 'back',
      family: 'leg_iso',
    };
  }
  if (hasAny(name, ['leg curl', 'leg extension', 'quad extension', 'nordic'])) {
    const isCurl = name.includes('curl') || name.includes('nordic');
    return {
      archetype: 'knee_isolation',
      params: {
        implement,
        variant: name.includes('nordic')
          ? 'nordic'
          : isCurl
            ? name.includes('seated')
              ? 'seated_curl'
              : 'lying_curl'
            : 'extension',
      },
      dominantView: isCurl ? 'back' : 'front',
      family: 'leg_iso',
    };
  }
  if (hasAny(name, ['squat']) || exercise.muscleGroup === 'legs') {
    if (primary.includes('hamstring')) {
      return {
        archetype: 'floor_hip_hinge',
        params: { implement, variant: 'rdl' },
        dominantView: 'back',
        family: 'hinge',
      };
    }
    if (primary.includes('glute')) {
      return {
        archetype: 'hip_thrust_kickback',
        params: { implement, variant: 'hip_thrust' },
        dominantView: 'back',
        family: 'thrust',
      };
    }
    if (primary.includes('calv')) {
      return {
        archetype: 'ankle_calf_tibialis',
        params: { implement, variant: 'standing' },
        dominantView: 'back',
        family: 'calf',
      };
    }
    return {
      archetype: 'squat_pattern',
      params: {
        implement,
        variant: name.includes('hack')
          ? 'hack'
          : name.includes('pendulum')
            ? 'pendulum'
            : 'squat',
      },
      dominantView: 'front',
      family: 'squat',
    };
  }

  // Pull hints
  if (hasAny(name, ['shrug', 'carry', 'walk']) && exercise.muscleGroup === 'pull') {
    return {
      archetype: 'shrug_and_carry',
      params: { implement, variant: name.includes('carry') || name.includes('walk') ? 'carry' : 'shrug' },
      dominantView: 'back',
      family: 'shrug',
    };
  }
  if (hasAny(name, ['wrist'])) {
    return {
      archetype: 'wrist_isolation',
      params: { implement },
      dominantView: 'front',
      family: 'curl',
    };
  }
  if (hasAny(name, ['curl'])) {
    return {
      archetype: 'elbow_curl',
      params: {
        implement,
        variant: name.includes('preacher') ? 'preacher' : 'standing',
      },
      dominantView: 'front',
      family: 'curl',
    };
  }
  if (hasAny(name, ['pulldown', 'pull-up', 'pullup', 'chin-up', 'chinup'])) {
    return {
      archetype: 'vertical_pull',
      params: {
        implement,
        stance: implement === 'bodyweight' ? 'hanging' : 'seated',
      },
      dominantView: 'back',
      family: 'pull_vertical',
    };
  }
  if (hasAny(name, ['face pull', 'rear delt', 'reverse fly', 'reverse pec'])) {
    return {
      archetype: 'rear_delt_isolation',
      params: { implement },
      dominantView: 'back',
      family: 'row',
    };
  }
  if (hasAny(name, ['back extension', 'hyperextension', 'good morning'])) {
    return {
      archetype: 'back_extension_hinge',
      params: {
        implement,
        variant: name.includes('good morning')
          ? 'good_morning'
          : name.includes('reverse')
            ? 'reverse_hyper'
            : 'hyper',
      },
      dominantView: 'back',
      family: 'back_hinge',
    };
  }
  if (hasAny(name, ['row']) && !name.includes('upright')) {
    return {
      archetype: 'horizontal_row',
      params: {
        implement,
        variant: name.includes('chest-supported') || name.includes('chest supported')
          ? 'chest_supported'
          : name.includes('inverted')
            ? 'inverted'
            : 'row',
      },
      dominantView: 'back',
      family: 'row',
    };
  }

  // Push hints
  if (hasAny(name, ['push-up', 'pushup'])) {
    return {
      archetype: 'push_up',
      params: {
        implement: 'bodyweight',
        variant: name.includes('incline')
          ? 'incline'
          : name.includes('decline')
            ? 'decline'
            : name.includes('pike')
              ? 'pike'
              : 'standard',
      },
      dominantView: 'front',
      family: 'pushup',
    };
  }
  if (hasAny(name, ['fly', 'pec deck', 'crossover'])) {
    return {
      archetype: 'chest_fly',
      params: {
        implement,
        benchAngleDeg: name.includes('incline') ? 30 : 0,
        cableOrigin: name.includes('high') ? 'high' : name.includes('low') ? 'low' : 'mid',
      },
      dominantView: 'front',
      family: 'fly',
    };
  }
  if (hasAny(name, ['dip'])) {
    return {
      archetype: 'dip_pattern',
      params: { implement, variant: primary.includes('chest') ? 'chest' : 'tricep' },
      dominantView: primary.includes('chest') ? 'front' : 'back',
      family: 'dip',
    };
  }
  if (hasAny(name, ['pullover'])) {
    return {
      archetype: 'pullover',
      params: { implement },
      dominantView: 'front',
      family: 'fly',
    };
  }
  if (hasAny(name, ['skull', 'overhead tricep', 'french press', 'tricep extension', 'pushdown', 'kickback']) || primary.includes('tricep')) {
    const isOverhead = hasAny(name, ['overhead', 'skull', 'french']);
    return {
      archetype: isOverhead ? 'tricep_overhead_skull' : 'tricep_pushdown_kickback',
      params: {
        implement,
        variant: name.includes('skull')
          ? 'skullcrusher'
          : isOverhead
            ? 'overhead'
            : name.includes('kickback')
              ? 'kickback'
              : 'pushdown',
        stance: name.includes('skull') ? 'supine' : 'standard',
      },
      dominantView: isOverhead ? 'front' : 'back',
      family: 'tricep',
    };
  }
  if (hasAny(name, ['raise', 'upright row'])) {
    return {
      archetype: 'shoulder_raise_upright',
      params: {
        implement,
        variant: name.includes('upright')
          ? 'upright_row'
          : name.includes('front')
            ? 'front_raise'
            : 'lateral',
      },
      dominantView: 'front',
      family: 'raise',
    };
  }
  if (hasAny(name, ['shoulder press', 'overhead press', 'ohp', 'military', 'arnold']) || primary.includes('shoulder')) {
    return {
      archetype: 'vertical_press',
      params: {
        implement,
        stance: name.includes('seated') ? 'seated' : 'standard',
      },
      dominantView: 'front',
      family: 'press_vertical',
    };
  }
  if (hasAny(name, ['press']) || exercise.muscleGroup === 'push') {
    const angle = name.includes('incline') ? 30 : name.includes('decline') ? -15 : 0;
    return {
      archetype: 'horizontal_press',
      params: {
        implement,
        benchAngleDeg: angle,
        variant: name.includes('floor') ? 'floor' : undefined,
      },
      dominantView: 'front',
      family: 'press_horizontal',
    };
  }

  // Fallback by muscle group if pull reached here without keyword match
  if (exercise.muscleGroup === 'pull') {
    if (primary.includes('bicep')) {
      return {
        archetype: 'elbow_curl',
        params: { implement, variant: 'standing' },
        dominantView: 'front',
        family: 'curl',
      };
    }
    return {
      archetype: 'horizontal_row',
      params: { implement, variant: 'row' },
      dominantView: 'back',
      family: 'row',
    };
  }

  return {
    archetype: 'horizontal_press',
    params: { implement, benchAngleDeg: 0 },
    dominantView: 'front',
    family: 'press_horizontal',
  };
}

function buildEquipmentSetupBullet(equipment: EquipmentType, name: string): string {
  switch (equipment) {
    case 'barbell':
      return `Set a balanced barbell grip and check collar security before starting ${name}.`;
    case 'dumbbell':
      return `Hold dumbbells evenly with neutral wrists and controlled shoulder positioning.`;
    case 'cable':
      return `Set pulley height to match the line of pull and take one step back for constant tension.`;
    case 'machine':
      return `Adjust seat height and pivot alignment so joints track smoothly with the machine arm.`;
    case 'bodyweight':
      return `Establish a stable floor or bar anchor and create full-body bracing tension first.`;
  }
}

export function buildCustomExerciseFormGuide(
  exercise: Exercise,
): ExerciseFormGuide {
  const cls = classifyCustomExercise(exercise);
  const eqName = EQUIPMENT_LABELS[exercise.equipment];
  const eqSetup = buildEquipmentSetupBullet(exercise.equipment, exercise.name);

  switch (cls.family) {
    case 'cardio_erg':
    case 'cardio_stride':
      return {
        exerciseId: exercise.id,
        archetype: cls.archetype,
        params: cls.params,
        dominantView: cls.dominantView,
        tempo: 'Smooth continuous cadence · sustainable effort',
        breathing: 'Rhythmic diaphragmatic breathing matched to your stride or stroke rate.',
        setup: [
          eqSetup,
          'Stand or sit tall with relaxed shoulders and a lightly braced midsection.',
        ],
        execution: [
          'Initiate each stroke or stride smoothly without jerking into the catch or impact.',
          'Maintain consistent rhythm and clean joint alignment across the target duration.',
          'Adjust pace or resistance gradually so posture stays crisp under fatigue.',
        ],
        cues: ['Steady rhythmic cadence', 'Relaxed tall posture', 'Smooth force transfer'],
        mistakes: [
          'Slouching or tensing the shoulders as fatigue accumulates',
          'Starting too aggressively before establishing aerobic rhythm',
        ],
      };

    case 'core_plank':
      return {
        exerciseId: exercise.id,
        archetype: cls.archetype,
        params: cls.params,
        dominantView: cls.dominantView,
        tempo: 'Isometric or 3s reach · continuous trunk brace',
        breathing: 'Controlled shallow breaths behind a firm 360-degree abdominal brace.',
        setup: [
          eqSetup,
          'Tuck the pelvis slightly under and pull ribs down toward the hips.',
        ],
        execution: [
          'Press actively into the floor or support to keep shoulder blades stable.',
          'Hold spinal alignment straight without letting the lower back arch.',
          'Squeeze glutes and quads evenly until the hold or rollout finishes.',
        ],
        cues: ['Ribs stacked over hips', 'Squeeze glutes tight', 'Resist lower-back arch'],
        mistakes: [
          'Allowing the hips to sag into lumbar hyperextension',
          'Holding breath rigidly instead of breathing behind the brace',
        ],
      };

    case 'core_rotate':
      return {
        exerciseId: exercise.id,
        archetype: cls.archetype,
        params: cls.params,
        dominantView: cls.dominantView,
        tempo: '2s drive · 1s hold · 2s return',
        breathing: 'Exhale through the rotational brace; inhale smoothly on the return.',
        setup: [
          eqSetup,
          'Stack ribcage over hips with knees softly unlocked and feet planted.',
        ],
        execution: [
          `Drive or resist rotation cleanly through the torso using the ${eqName} load.`,
          'Keep shoulders level and avoid twisting purely with the arms.',
          'Return under full control and match repetitions evenly on both sides.',
        ],
        cues: ['Move through ribcage', 'Keep hips stable', 'Control both sides'],
        mistakes: [
          'Twisting only the arms while the torso stays static',
          'Letting resistance snap the spine back rapidly',
        ],
      };

    case 'core_flex':
      return {
        exerciseId: exercise.id,
        archetype: cls.archetype,
        params: cls.params,
        dominantView: cls.dominantView,
        tempo: '2s flex · 1s squeeze · 2-3s lower',
        breathing: 'Exhale forcefully as the abs shorten; inhale on the controlled eccentric.',
        setup: [
          eqSetup,
          'Anchor the lower back or upper torso so the spine or pelvis can curl cleanly.',
        ],
        execution: [
          'Initiate the rep by curling the ribs toward the pelvis or pelvis toward the ribs.',
          'Pause briefly at peak abdominal contraction without yanking the neck.',
          'Lower slowly under tension without relaxing into lumbar extension.',
        ],
        cues: ['Ribs to pelvis', 'Zero neck yanking', 'Slow controlled descent'],
        mistakes: [
          'Swinging with hip momentum instead of flexing the trunk',
          'Allowing the lower back to arch away from support',
        ],
      };

    case 'squat':
    case 'lunge':
    case 'hinge':
    case 'thrust':
    case 'leg_iso':
    case 'calf':
      return {
        exerciseId: exercise.id,
        archetype: cls.archetype,
        params: cls.params,
        dominantView: cls.dominantView,
        tempo: '2-3s lower · 1s pause · 1s drive',
        breathing: 'Inhale and brace the core before descending; exhale past the sticking point.',
        setup: [
          eqSetup,
          'Root feet evenly across heel, big toe, and pinky toe with a braced neutral spine.',
        ],
        execution: [
          'Lower under control through the target knee or hip range without losing spinal alignment.',
          'Pause briefly at the stretched or peak position with full tension in the target muscle.',
          'Drive smoothly back to lockout while keeping knees tracking cleanly over the toes.',
        ],
        cues: ['Brace before moving', 'Track knees over toes', 'Own the bottom pause'],
        mistakes: [
          'Rounding the lower back or letting knees collapse inward under load',
          'Bouncing rapidly out of the bottom to skip the hardest range',
        ],
      };

    case 'pull_vertical':
    case 'row':
    case 'curl':
    case 'shrug':
    case 'back_hinge':
      return {
        exerciseId: exercise.id,
        archetype: cls.archetype,
        params: cls.params,
        dominantView: cls.dominantView,
        tempo: '1s pull · 1s squeeze · 2-3s lower',
        breathing: 'Exhale during the pulling effort; inhale cleanly during the lengthening phase.',
        setup: [
          eqSetup,
          'Set shoulders down away from the ears and brace the torso before initiating the pull.',
        ],
        execution: [
          'Lead with the elbows or target joint to move the load cleanly through full range.',
          'Pause for a full beat at peak contraction without using body English.',
          'Lower the resistance smoothly to a full stretch without losing posture.',
        ],
        cues: ['Shoulders down first', 'Control the eccentric', 'Pause at peak squeeze'],
        mistakes: [
          'Swinging the torso to heave excessive weight through the rep',
          'Cutting the stretch short before full muscle lengthening',
        ],
      };

    default:
      return {
        exerciseId: exercise.id,
        archetype: cls.archetype,
        params: cls.params,
        dominantView: cls.dominantView,
        tempo: '2-3s lower · 1s pause · 1s press',
        breathing: 'Inhale on the lowering phase; exhale steadily as you press to lockout.',
        setup: [
          eqSetup,
          'Pin shoulder blades gently back and down with feet planted firmly for stability.',
        ],
        execution: [
          `Lower the ${eqName} load smoothly along a repeatable path while keeping wrists stacked.`,
          'Pause briefly at peak stretch without relaxing shoulder tension.',
          'Press back up cleanly toward lockout while keeping the torso braced.',
        ],
        cues: ['Pack shoulder blades', 'Stack wrists over elbows', 'Control the descent'],
        mistakes: [
          'Flaring elbows wide or letting shoulders roll forward',
          'Bouncing out of the bottom without control',
        ],
      };
  }
}

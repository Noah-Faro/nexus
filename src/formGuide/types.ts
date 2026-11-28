import type { MuscleRecoveryUnitId } from '../recovery/types';

export const FORM_STAGE_VIEW_BOX = '0 0 240 210' as const;

export const MOVEMENT_ARCHETYPE_IDS = [
  'horizontal_press',
  'push_up',
  'chest_fly',
  'dip_pattern',
  'pullover',
  'vertical_press',
  'shoulder_raise_upright',
  'tricep_pushdown_kickback',
  'tricep_overhead_skull',
  'vertical_pull',
  'horizontal_row',
  'rear_delt_isolation',
  'shrug_and_carry',
  'back_extension_hinge',
  'elbow_curl',
  'wrist_isolation',
  'squat_pattern',
  'leg_press_sled',
  'lunge_split_step',
  'floor_hip_hinge',
  'hip_thrust_kickback',
  'knee_isolation',
  'hip_abduction_adduction',
  'ankle_calf_tibialis',
  'spinal_flexion_core',
  'leg_raise_core',
  'anti_extension_core',
  'rotation_anti_rotation',
  'cardio_locomotion',
  'cardio_erg_station',
] as const;

export type MovementArchetypeId = (typeof MOVEMENT_ARCHETYPE_IDS)[number];

export const BODY_MUSCLE_ZONE_IDS = [
  'chest',
  'front_delts',
  'side_delts',
  'rear_delts',
  'lats',
  'upper_back',
  'traps',
  'biceps',
  'triceps',
  'forearms',
  'abs',
  'obliques',
  'spinal_erectors',
  'glutes',
  'quads',
  'hamstrings',
  'adductors',
  'calves',
  'tibialis',
] as const;

export type BodyMuscleZoneId = (typeof BODY_MUSCLE_ZONE_IDS)[number];

export interface ArchetypeVariantParams {
  variant?: string;
  benchAngleDeg?: number;
  implement?:
    | 'barbell'
    | 'ez_bar'
    | 'dumbbell'
    | 'cable'
    | 'smith'
    | 'machine'
    | 'bodyweight';
  cableOrigin?: 'low' | 'mid' | 'high';
  grip?: 'pronated' | 'supinated' | 'neutral' | 'close' | 'wide' | 'rope';
  stance?:
    | 'standard'
    | 'wide_sumo'
    | 'split'
    | 'seated'
    | 'kneeling'
    | 'supine'
    | 'prone'
    | 'hanging';
  unilateral?: boolean;
}

export interface ExerciseFormGuide {
  exerciseId: string;
  archetype: MovementArchetypeId;
  params?: ArchetypeVariantParams;
  dominantView?: 'front' | 'back';
  tempo: string;
  breathing: string;
  setup: readonly string[];
  execution: readonly string[];
  cues: readonly string[];
  mistakes: readonly string[];
}

export interface ResolvedExerciseFormGuide extends ExerciseFormGuide {
  exerciseName: string;
  primaryMuscleLabel: string;
  equipmentLabel: string;
  primaryUnitIds: readonly MuscleRecoveryUnitId[];
  secondaryUnitIds: readonly MuscleRecoveryUnitId[];
  stabilizerUnitIds: readonly MuscleRecoveryUnitId[];
  primaryZones: readonly BodyMuscleZoneId[];
  secondaryZones: readonly BodyMuscleZoneId[];
  isCustomFallback: boolean;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface JointPose {
  head: Point2D;
  neck: Point2D;
  shoulder: Point2D;
  elbow: Point2D;
  wrist: Point2D;
  ribcage: Point2D;
  hip: Point2D;
  knee: Point2D;
  ankle: Point2D;
  toe: Point2D;
  farShoulder?: Point2D;
  farElbow?: Point2D;
  farWrist?: Point2D;
  farHip?: Point2D;
  farKnee?: Point2D;
  farAnkle?: Point2D;
  farToe?: Point2D;
}

export interface SvgPathElementSpec {
  kind: 'path';
  key: string;
  d: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
  strokeLinecap?: 'round' | 'butt' | 'square';
  strokeLinejoin?: 'round' | 'miter' | 'bevel';
  opacity?: number;
}

export interface SvgCircleElementSpec {
  kind: 'circle';
  key: string;
  cx: number;
  cy: number;
  r: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
}

export interface SvgLineElementSpec {
  kind: 'line';
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke: string;
  strokeWidth: number;
  strokeDasharray?: string;
  strokeLinecap?: 'round' | 'butt';
  opacity?: number;
}

export interface ExerciseSvgScene {
  viewBox: typeof FORM_STAGE_VIEW_BOX;
  phaseLabel: 'Setup' | 'Transition' | 'Peak';
  gridLines: readonly SvgLineElementSpec[];
  equipmentBack: readonly (
    | SvgPathElementSpec
    | SvgLineElementSpec
    | SvgCircleElementSpec
  )[];
  bodyPaths: readonly (SvgPathElementSpec | SvgCircleElementSpec)[];
  muscleGlowPaths: readonly SvgPathElementSpec[];
  equipmentFront: readonly (
    | SvgPathElementSpec
    | SvgLineElementSpec
    | SvgCircleElementSpec
  )[];
  trajectoryPaths: readonly SvgPathElementSpec[];
}

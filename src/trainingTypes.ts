export interface WorkoutTemplate {
  id: string;
  name: string;            // "Push A", "Pull B", etc.
  exercises: TemplateExercise[];
  color?: string;          // Accent color for the template card
}

export interface TemplateExercise {
  exerciseId: string;      // References exercise library
  targetSets: number;
  targetReps: number;
  targetMinutes?: number;
  notes?: string;          // "Pause at bottom", "Slow eccentric"
}

export type MuscleGroup = 'push' | 'pull' | 'legs' | 'core' | 'cardio';
export type EquipmentType = 'barbell' | 'dumbbell' | 'cable' | 'machine' | 'bodyweight';

export const PRIMARY_MUSCLE_LABELS = [
  'Chest',
  'Shoulders',
  'Triceps',
  'Lats',
  'Back',
  'Lower Back',
  'Rear Delts',
  'Traps',
  'Biceps',
  'Forearms',
  'Quads',
  'Hamstrings',
  'Glutes',
  'Adductors',
  'Calves',
  'Tibialis',
  'Abs',
  'Obliques',
  'Cardio',
] as const;

export type PrimaryMuscleLabel = (typeof PRIMARY_MUSCLE_LABELS)[number];

export interface Exercise {
  id: string;
  name: string;            // "Bench Press", "Lateral Raise"
  muscleGroup: MuscleGroup;
  primaryMuscle?: string;  // e.g. "Chest", "Biceps"
  equipment: EquipmentType;
  incrementStep: number;   // default fallback
  isCustom: boolean;       // true if created via Exercise Synthesizer
  weightUnit: 'kg' | 'lbs';// Per-exercise toggle, defaults to kg
  trackingType?: 'weight_reps' | 'time' | 'time_distance';
}

export interface LoggedSet {
  id: string;
  exerciseId: string;
  exerciseName: string;    // Snapshot for history display
  setNumber: number;
  weight: number;          // in the exercise's configured unit
  weightUnit: 'kg' | 'lbs';
  reps: number;
  timeMinutes?: number;
  rpe?: number;            // Rate of Perceived Exertion (1-10)
  isWarmup?: boolean;      // NEW FIELD
  timestamp: number;
  estimated1RM: number;    // Auto-calculated: weight * (1 + reps/30)
}

export interface WorkoutSession {
  id: string;
  templateId: string;
  templateName: string;    // Snapshot of template name at time of session
  startTime: number;       // Unix timestamp
  endTime?: number;        // Unix timestamp - set when session is finished
  durationMinutes?: number;
  sets: LoggedSet[];
  totalVolume: number;     // Sum of (weight * reps) across all sets
  sessionNumber: number;   // Sequential session count
  exercises?: TemplateExercise[];
}

export interface ExerciseDefaults {
  defaultWeight: number;
  defaultReps: number;
  weightUnit?: 'kg' | 'lbs';
}

export interface GymProfile {
  id: string;
  name: string;
  equipmentIncrements: Partial<Record<EquipmentType, number>>;
}

export interface VolumeStateSnapshot {
  weekId: string;
  muscleGroup: string;
  totalSets: number;
  best1RMAnchor: number | null;
}

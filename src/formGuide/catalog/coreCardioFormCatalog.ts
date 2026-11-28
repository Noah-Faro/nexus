import type { ExerciseFormGuide } from '../types';

export const CORE_CARDIO_FORM_CATALOG: Readonly<
  Record<string, ExerciseFormGuide>
> = Object.freeze({
  // CORE (17)
  crunch: {
    exerciseId: 'crunch',
    archetype: 'spinal_flexion_core',
    params: { implement: 'bodyweight', variant: 'crunch' },
    dominantView: 'front',
    tempo: '2s curl · 1s squeeze · 2s lower',
    breathing: 'Exhale forcefully as ribs curl down; inhale smoothly on the descent.',
    setup: [
      'Lie supine with knees bent ~90 degrees and feet flat on the floor.',
      'Cross arms over chest or place fingertips lightly behind the ears.',
      'Press the lower back gently into the mat to set pelvic position.',
    ],
    execution: [
      'Tuck the chin slightly and flex the thoracic spine to curl ribs toward the pelvis.',
      'Pause at peak contraction while keeping the lower back anchored on the floor.',
      'Lower the shoulder blades under control without relaxing abdominal tension.',
    ],
    cues: [
      'Ribs to pelvis',
      'Shoulder blades clear floor',
      'Keep neck neutral',
    ],
    mistakes: [
      'Yanking the head forward with the hands',
      'Hinging from the hips into a full sit-up using momentum',
      'Holding breath at peak spinal flexion',
    ],
  },

  plank: {
    exerciseId: 'plank',
    archetype: 'anti_extension_core',
    params: { implement: 'bodyweight', variant: 'plank' },
    dominantView: 'front',
    tempo: 'Isometric hold · continuous full-body tension',
    breathing: 'Shallow, rhythmic diaphragmatic breaths behind a firm abdominal brace.',
    setup: [
      'Place forearms parallel on the mat with elbows directly beneath the shoulders.',
      'Extend legs behind you on the balls of the feet at hip width.',
      'Tuck the pelvis into slight posterior tilt and squeeze glutes and quads.',
    ],
    execution: [
      'Push the forearms firmly into the floor to protract the shoulder blades slightly.',
      'Lock the ribcage down toward the pelvis so the torso forms one rigid line.',
      'Hold steady alignment for the target duration without letting the hips sag or hike.',
    ],
    cues: [
      'Tuck tailbone under',
      'Pull elbows toward toes',
      'Squeeze glutes and quads',
    ],
    mistakes: [
      'Allowing the lower back to arch and hips to drop',
      'Piking the hips high to relieve core load',
      'Shrugging the shoulders up toward the ears',
    ],
  },

  'leg-raise': {
    exerciseId: 'leg-raise',
    archetype: 'leg_raise_core',
    params: { stance: 'supine', implement: 'bodyweight', variant: 'lying' },
    dominantView: 'front',
    tempo: '2s raise · 1s tilt · 3s lower',
    breathing: 'Inhale before lowering; exhale steadily as the legs lift.',
    setup: [
      'Lie flat on a mat with legs extended and hands placed beside or under the glutes.',
      'Flatten the lumbar spine into the floor by drawing the lower ribs down.',
      'Hover the heels a few centimeters off the floor to initiate tension.',
    ],
    execution: [
      'Raise the legs together until vertical, keeping only a soft knee unlock.',
      'Finish the top of the rep by curling the pelvis slightly off the mat.',
      'Lower the legs slowly only as far as the lower back stays pinned down.',
    ],
    cues: [
      'Pin lower back down',
      'Curl pelvis at top',
      'Stop before back arches',
    ],
    mistakes: [
      'Letting the lumbar spine arch off the floor near the bottom',
      'Swinging the legs up with momentum',
      'Dropping the heels heavily onto the mat between reps',
    ],
  },

  'cable-crunch': {
    exerciseId: 'cable-crunch',
    archetype: 'spinal_flexion_core',
    params: { implement: 'cable', variant: 'crunch' },
    dominantView: 'front',
    tempo: '2s crunch · 1s peak · 2s return',
    breathing: 'Exhale hard as elbows drive down; inhale on the controlled return.',
    setup: [
      'Attach a rope to a high pulley and kneel roughly a meter back on a pad.',
      'Hold the rope ends beside the temples or collarbone with elbows tucked in.',
      'Lock the hips at ~90 degrees so the torso starts hinged slightly forward.',
    ],
    execution: [
      'Round the upper and mid spine downward, pulling ribs toward the pubic bone.',
      'Hold the hips stationary rather than sitting back onto the heels.',
      'Extend the spine slowly under cable tension until the abs reach a full stretch.',
    ],
    cues: [
      'Keep hips frozen',
      'Curl elbows to thighs',
      'Flex spine, not hips',
    ],
    mistakes: [
      'Bowing at the hip joint instead of flexing the spine',
      'Pulling the rope down with the arms and lats',
      'Letting the weight stack slam between repetitions',
    ],
  },

  'hanging-leg-raise': {
    exerciseId: 'hanging-leg-raise',
    archetype: 'leg_raise_core',
    params: { stance: 'hanging', implement: 'bodyweight' },
    dominantView: 'front',
    tempo: '2s lift · 1s curl · 3s lower',
    breathing: 'Inhale at the dead hang; exhale as the legs and pelvis curl upward.',
    setup: [
      'Grip a pull-up bar slightly wider than shoulders with arms straight and lats engaged.',
      'Steady the body in a hollow position so there is zero backward swing.',
      'Press the ankles together and brace the abs before starting the lift.',
    ],
    execution: [
      'Lift the straight legs forward and upward past hip height.',
      'Roll the pelvis upward toward the ribcage to target the lower abdominals.',
      'Lower the legs slowly without letting the hips swing behind the bar.',
    ],
    cues: [
      'Show soles to wall',
      'Tilt pelvis up top',
      'Control the descent',
    ],
    mistakes: [
      'Using a kipping swing to throw the legs upward',
      'Stopping at 90 degrees with zero posterior pelvic tilt',
      'Dropping the legs rapidly into a pendulum bounce',
    ],
  },

  'machine-ab-crunch': {
    exerciseId: 'machine-ab-crunch',
    archetype: 'spinal_flexion_core',
    params: { implement: 'machine', variant: 'crunch' },
    dominantView: 'front',
    tempo: '2s flex · 1s squeeze · 2s extend',
    breathing: 'Exhale through the crunching phase; inhale smoothly on the return.',
    setup: [
      'Adjust the seat height so the torso pivot aligns near your mid-abdomen.',
      'Hook feet under the lower rollers and grip the top handles lightly.',
      'Rest the upper chest or shoulders squarely against the movement pad.',
    ],
    execution: [
      'Curl the ribcage forward and down toward the hips by contracting the abs.',
      'Pause briefly at full flexion while avoiding pulling with the arms.',
      'Return the weight stack under control without letting plates touch down.',
    ],
    cues: [
      'Drive ribs downward',
      'Light grip on handles',
      'Smooth stack control',
    ],
    mistakes: [
      'Pulling the machine handles with biceps and lats',
      'Misaligning the seat so the lower back hyperextends',
      'Bouncing the weight stack off the bottom',
    ],
  },

  'ab-wheel-rollout': {
    exerciseId: 'ab-wheel-rollout',
    archetype: 'anti_extension_core',
    params: { implement: 'bodyweight', variant: 'ab_wheel' },
    dominantView: 'front',
    tempo: '3s roll out · 1s pause · 2s pull back',
    breathing: 'Inhale and brace hard before rolling out; exhale as you pull back in.',
    setup: [
      'Kneel on a padded mat with knees hip-width and grip the wheel handles firmly.',
      'Stack shoulders over wrists, round the upper back slightly, and tuck the pelvis.',
      'Squeeze the glutes before moving so the lumbar spine stays locked.',
    ],
    execution: [
      'Roll the wheel forward slowly, letting hips and shoulders travel together.',
      'Extend only as far as you can maintain a braced, non-arching lower back.',
      'Press down through the arms and pull the wheel back toward the knees using the abs.',
    ],
    cues: [
      'Keep tailbone tucked',
      'Hips move with arms',
      'Brace before reaching',
    ],
    mistakes: [
      'Letting the lower back sag into extension at full reach',
      'Hinging the hips backward first while arms stay planted',
      'Over-reaching beyond core bracing capacity',
    ],
  },

  'cable-woodchopper': {
    exerciseId: 'cable-woodchopper',
    archetype: 'rotation_anti_rotation',
    params: { implement: 'cable', variant: 'woodchopper', cableOrigin: 'high' },
    dominantView: 'front',
    tempo: '1s chop · 1s hold · 2s return',
    breathing: 'Exhale sharply through the diagonal chop; inhale on the controlled return.',
    setup: [
      'Set a pulley above shoulder height and stand perpendicular to the stack.',
      'Grip the D-handle with both hands, arms long, feet slightly wider than hips.',
      'Square the hips and brace the core before stepping away to load the cable.',
    ],
    execution: [
      'Rotate the ribcage diagonally down and across toward the opposite hip.',
      'Keep elbows relatively straight and pivot the trailing foot slightly to protect knees.',
      'Resist the cable pull on the way back up until the obliques stretch cleanly.',
    ],
    cues: [
      'Rotate through ribcage',
      'Keep arms long',
      'Control the return',
    ],
    mistakes: [
      'Flexing and pulling solely with the arms like a tricep pressdown',
      'Twisting the knees without pivoting the back foot',
      'Letting the weight stack yank the torso back uncontrollably',
    ],
  },

  'russian-twist': {
    exerciseId: 'russian-twist',
    archetype: 'rotation_anti_rotation',
    params: { implement: 'bodyweight', variant: 'russian_twist' },
    dominantView: 'front',
    tempo: '1s rotate · 1s pause · 1s switch',
    breathing: 'Exhale on each side rotation; maintain steady core bracing throughout.',
    setup: [
      'Sit on the floor with knees bent and lean the torso back ~45 degrees with a flat spine.',
      'Keep heels lightly planted for stability or hover feet slightly off the mat.',
      'Clasp hands together in front of the chest with elbows bent.',
    ],
    execution: [
      'Turn the chest and shoulders smoothly toward one hip without rounding the back.',
      'Pause briefly at end-range rotation so the obliques stabilize the torso.',
      'Rotate evenly across center to the opposite side at a controlled tempo.',
    ],
    cues: [
      'Turn chest, not hands',
      'Keep spine tall',
      'Anchor hips steady',
    ],
    mistakes: [
      'Swinging only the arms side-to-side while shoulders stay square',
      'Collapsing into a rounded C-shape in the lower back',
      'Whipping legs violently to counterbalance torso twist',
    ],
  },

  'side-plank': {
    exerciseId: 'side-plank',
    archetype: 'anti_extension_core',
    params: { implement: 'bodyweight', variant: 'side_plank' },
    dominantView: 'front',
    tempo: 'Isometric hold · equal time per side',
    breathing: 'Steady lateral ribcage breaths while keeping the waist braced.',
    setup: [
      'Lie on your side with the bottom elbow directly beneath the shoulder.',
      'Stack the feet or stagger the top foot slightly forward for balance.',
      'Align ears, shoulders, hips, and ankles in one straight lateral plane.',
    ],
    execution: [
      'Drive the forearm into the mat and lift the hips off the floor.',
      'Elevate the underside of the waist actively to avoid hip sag.',
      'Hold the straight-body line for time, then repeat evenly on the other side.',
    ],
    cues: [
      'Lift bottom hip high',
      'Stack shoulders square',
      'Press floor away',
    ],
    mistakes: [
      'Allowing the hips to dip toward the mat',
      'Rotating the top shoulder forward toward the floor',
      'Letting the bottom shoulder collapse toward the ear',
    ],
  },

  'captains-chair-leg-raise': {
    exerciseId: 'captains-chair-leg-raise',
    archetype: 'leg_raise_core',
    params: { stance: 'hanging', implement: 'machine', variant: 'knee_raise' },
    dominantView: 'front',
    tempo: '2s raise · 1s tilt · 2s lower',
    breathing: 'Inhale at bottom extension; exhale as the knees and pelvis curl up.',
    setup: [
      'Support bodyweight on the forearm pads and grip the handles firmly.',
      'Press the lower and mid back squarely against the vertical backrest pad.',
      'Push shoulders down away from the ears before lifting the legs.',
    ],
    execution: [
      'Draw the knees upward toward the chest until the thighs pass parallel.',
      'Curl the tailbone slightly forward off the pad at the top of each rep.',
      'Lower the legs under control without swinging off the backrest.',
    ],
    cues: [
      'Press back into pad',
      'Curl pelvis forward',
      'Depress shoulders',
    ],
    mistakes: [
      'Stopping the lift at 90 degrees so only hip flexors work',
      'Letting the shoulders shrug up into the neck',
      'Swinging legs forward with momentum off the pad',
    ],
  },

  'decline-crunch': {
    exerciseId: 'decline-crunch',
    archetype: 'spinal_flexion_core',
    params: { implement: 'bodyweight', variant: 'decline' },
    dominantView: 'front',
    tempo: '2s curl · 1s squeeze · 3s lower',
    breathing: 'Exhale through the upward curl; inhale during the controlled descent.',
    setup: [
      'Lock ankles securely under the roller pads of a decline bench.',
      'Sit tall, brace the abs, and cross arms over the chest or behind the ears.',
      'Lower halfway back so the torso is suspended under abdominal tension.',
    ],
    execution: [
      'Flex the spine to curl the chest upward toward the thighs.',
      'Stop just short of vertical so gravity does not unload the abs at the top.',
      'Unroll vertebrae down under control without resting flat on the bench.',
    ],
    cues: [
      'Keep tension at top',
      'Unroll one vertebra',
      'Brace before rising',
    ],
    mistakes: [
      'Dropping all the way flat and bouncing up off the bench',
      'Pulling on the neck or throwing elbows forward',
      'Sitting completely upright and resting between reps',
    ],
  },

  'bicycle-crunch': {
    exerciseId: 'bicycle-crunch',
    archetype: 'spinal_flexion_core',
    params: { implement: 'bodyweight', variant: 'bicycle' },
    dominantView: 'front',
    tempo: '2s rotate · 1s pause · 2s switch',
    breathing: 'Exhale forcefully on each diagonal crunch; breathe rhythmically between sides.',
    setup: [
      'Lie supine with the lower back pressed into the floor and knees bent at 90 degrees.',
      'Place fingertips lightly behind the ears with elbows flared wide.',
      'Lift shoulder blades slightly off the mat to pre-engage the upper abs.',
    ],
    execution: [
      'Rotate the ribcage to bring one shoulder toward the opposite rising knee.',
      'Extend the opposite leg smoothly at a low angle that preserves lumbar contact.',
      'Switch sides deliberately with a brief pause at each rotated peak.',
    ],
    cues: [
      'Shoulder to knee',
      'Keep elbows wide',
      'Extend leg cleanly',
    ],
    mistakes: [
      'Rushing through sloppy reps with neck-pulling',
      'Touching elbow to knee by rounding shoulders instead of twisting ribs',
      'Dropping the extended leg so low the lower back arches',
    ],
  },

  'dead-bug': {
    exerciseId: 'dead-bug',
    archetype: 'leg_raise_core',
    params: { stance: 'supine', implement: 'bodyweight', variant: 'dead_bug' },
    dominantView: 'front',
    tempo: '3s reach · 1s hold · 2s return',
    breathing: 'Exhale slowly as opposite arm and leg extend; inhale as they return.',
    setup: [
      'Lie on your back with arms pointed straight at the ceiling over the shoulders.',
      'Raise knees and hips to 90 degrees in tabletop with shins parallel to the floor.',
      'Exhale to draw the ribs down and press the entire lower back into the mat.',
    ],
    execution: [
      'Simultaneously extend one leg forward and the opposite arm overhead.',
      'Keep the non-moving knee and arm completely frozen above the torso.',
      'Return smoothly to tabletop before alternating to the opposite diagonal.',
    ],
    cues: [
      'Crush floor with lumbar',
      'Move opposite limbs',
      'Freeze the stationary side',
    ],
    mistakes: [
      'Allowing an arch gap to open beneath the lower back',
      'Dropping the moving foot onto the floor',
      'Letting the stationary knee drift toward the chest',
    ],
  },

  'pallof-press': {
    exerciseId: 'pallof-press',
    archetype: 'rotation_anti_rotation',
    params: { implement: 'cable', variant: 'pallof', cableOrigin: 'mid' },
    dominantView: 'front',
    tempo: '1s press · 2s hold · 2s return',
    breathing: 'Exhale as you press hands away from the sternum; hold breath lightly or sip air at lockout.',
    setup: [
      'Set a cable pulley to chest height and stand sideways in an athletic half-squat.',
      'Interlock both hands around the D-handle against the center of your sternum.',
      'Square shoulders, ribs, and hips forward against the lateral cable tension.',
    ],
    execution: [
      'Press the handle straight out in front of the chest until elbows are extended.',
      'Resist any rotational pull toward the cable stack during a 2-second hold.',
      'Draw the hands back smoothly to the sternum along the midline.',
    ],
    cues: [
      'Press straight midline',
      'Refuse to rotate',
      'Stack ribs over pelvis',
    ],
    mistakes: [
      'Letting the arms drift laterally toward the cable tower',
      'Twisting the hips or shrugging the shoulders at full extension',
      'Using excessive weight that forces torso lean',
    ],
  },

  'torso-rotation-machine': {
    exerciseId: 'torso-rotation-machine',
    archetype: 'rotation_anti_rotation',
    params: { implement: 'machine', variant: 'torso_machine' },
    dominantView: 'front',
    tempo: '2s rotate · 1s squeeze · 2s return',
    breathing: 'Exhale through the rotational drive; inhale cleanly on the return.',
    setup: [
      'Set the cam angle to match your comfortable range of rotation.',
      'Sit tall, brace the lower body against the leg pads, and grip the handles.',
      'Keep knees and hips pointed firmly in the locked direction.',
    ],
    execution: [
      'Rotate the torso smoothly using the obliques while keeping shoulders level.',
      'Pause briefly at full contraction without twisting the lower spine violently.',
      'Return the pad slowly against resistance before repeating evenly on the opposite side.',
    ],
    cues: [
      'Keep hips locked',
      'Lead with obliques',
      'Smooth end-range pause',
    ],
    mistakes: [
      'Jerking the weight with upper-arm and shoulder momentum',
      'Twisting the knees past the machine pad alignment',
      'Training only one rotational direction',
    ],
  },

  'dumbbell-side-bend': {
    exerciseId: 'dumbbell-side-bend',
    archetype: 'rotation_anti_rotation',
    params: { implement: 'dumbbell', variant: 'side_bend' },
    dominantView: 'front',
    tempo: '2s lower · 1s pause · 2s pull upright',
    breathing: 'Inhale as you laterally flex toward the dumbbell; exhale as you pull upright.',
    setup: [
      'Stand tall with feet hip-width, holding one dumbbell at your side.',
      'Place the free hand lightly on your hip or behind your head.',
      'Keep chest proud and hips squared forward without twisting.',
    ],
    execution: [
      'Bend strictly sideways toward the loaded arm until you feel a stretch on the opposite oblique.',
      'Contract the opposite oblique to pull the torso smoothly back to upright.',
      'Avoid over-bending past vertical toward the unloaded side; finish all reps then switch.',
    ],
    cues: [
      'Pure side-to-side hinge',
      'Stay in one plane',
      'Pull with opposite waist',
    ],
    mistakes: [
      'Holding dumbbells in both hands so loads cancel each other out',
      'Leaning forward or twisting the torso during the bend',
      'Bouncing rapidly at the bottom of the stretch',
    ],
  },

  // CARDIO (15)
  'treadmill-run': {
    exerciseId: 'treadmill-run',
    archetype: 'cardio_locomotion',
    params: { implement: 'machine', variant: 'run', benchAngleDeg: 0 },
    dominantView: 'front',
    tempo: 'Rhythmic cadence · 165-185 steps/min',
    breathing: 'Steady rhythmic nasal-oral breathing matched to stride (e.g. 2:2 or 3:3 steps).',
    setup: [
      'Stand straddling the side rails until the belt reaches an easy warm-up pace.',
      'Set a slight 0.5-1% grade if desired to mimic outdoor air resistance.',
      'Stand tall with relaxed shoulders, bent elbows (~90 degrees), and eyes ahead.',
    ],
    execution: [
      'Strike midfoot directly beneath the hips rather than reaching the heel far ahead.',
      'Drive elbows straight backward cleanly without crossing hands past midline.',
      'Maintain light, quiet footfalls and a slight forward lean from the ankles.',
    ],
    cues: [
      'Land under hips',
      'Quiet midfoot strikes',
      'Relaxed tall posture',
    ],
    mistakes: [
      'Overstriding with straight knees ahead of the center of mass',
      'Holding onto the front console rails while running',
      'Slouching forward and looking down at your feet',
    ],
  },

  cycling: {
    exerciseId: 'cycling',
    archetype: 'cardio_erg_station',
    params: { implement: 'machine', variant: 'bike' },
    dominantView: 'front',
    tempo: 'Smooth circular cadence · 75-95 RPM',
    breathing: 'Deep, rhythmic diaphragmatic cadence aligned with pedal revolutions.',
    setup: [
      'Adjust saddle height so the knee retains a slight 25-30 degree bend at bottom dead center.',
      'Set handlebar height for a neutral spine with relaxed elbows and wrists.',
      'Center the ball of each foot squarely over the pedal axle.',
    ],
    execution: [
      'Apply even pressure around the full pedal stroke rather than mashing straight down.',
      'Keep hips level on the saddle and avoid rocking side-to-side under higher resistance.',
      'Match gear resistance and cadence to sustain target aerobic or threshold effort.',
    ],
    cues: [
      'Spin smooth circles',
      'Keep hips quiet',
      'Relax shoulders down',
    ],
    mistakes: [
      'Setting the saddle too low, overloading the front of the knees',
      'Setting the saddle too high, causing hips to rock side-to-side',
      'Locking elbows and dumping upper-body weight onto the wrists',
    ],
  },

  rowing: {
    exerciseId: 'rowing',
    archetype: 'cardio_erg_station',
    params: { implement: 'machine', variant: 'rowing' },
    dominantView: 'back',
    tempo: '1s explosive drive · 2s smooth recovery',
    breathing: 'Exhale forcefully at the finish of the drive; inhale smoothly during the recovery.',
    setup: [
      'Strap feet securely with the strap across the widest ball of the foot.',
      'Sit tall at the catch with vertical shins, straight arms, and braced lats.',
      'Set the damper to a moderate drag (typically 3-5) for crisp stroke speed.',
    ],
    execution: [
      'Drive sequentially: Legs push first, torso hinges back slightly, then arms pull handle to lower ribs.',
      'Keep wrists flat and elbows tracking back close to the sides at the finish.',
      'Reverse the exact sequence on recovery: Arms extend, torso hinges forward, then knees bend.',
    ],
    cues: [
      'Legs, body, arms',
      'Arms, body, legs',
      'Hang off straight arms',
    ],
    mistakes: [
      'Pulling with the arms before the legs finish extending',
      'Bending the knees early so the handle has to lift over them',
      'Hunching the lower back at the catch position',
    ],
  },

  stairmaster: {
    exerciseId: 'stairmaster',
    archetype: 'cardio_locomotion',
    params: { implement: 'machine', variant: 'stairs' },
    dominantView: 'front',
    tempo: 'Steady climbing cadence · full foot placement',
    breathing: 'Controlled rhythmic inhales and exhales matching every 2-3 steps.',
    setup: [
      'Step onto the stationary steps and hold side rails lightly only for initial balance.',
      'Stand upright with a slight athletic forward hinge from the ankles and hips.',
      'Start at a manageable step rate before dialing up intensity.',
    ],
    execution: [
      'Place the full foot—especially the heel—onto each step to recruit glutes and quads.',
      'Press smoothly through the lead leg without bouncing off the trailing toes.',
      'Keep hands off or resting feather-light on the rails to preserve true lower-body work.',
    ],
    cues: [
      'Whole foot on step',
      'Drive through heel',
      'Hands light on rails',
    ],
    mistakes: [
      'Leaning heavy bodyweight onto the side rails to cheat the climb',
      'Tip-toeing on the front edge of the steps',
      'Taking shallow mini-steps at overly frantic speed',
    ],
  },

  elliptical: {
    exerciseId: 'elliptical',
    archetype: 'cardio_locomotion',
    params: { implement: 'machine', variant: 'elliptical' },
    dominantView: 'front',
    tempo: 'Fluid continuous stride · 60-80 RPM',
    breathing: 'Steady aerobic breathing matched to smooth arm-and-leg rhythm.',
    setup: [
      'Step onto the foot pedals with heels flat and weight centered.',
      'Grip the moving handles lightly at chest height or use fixed center grips.',
      'Stand tall with shoulders back and core lightly engaged.',
    ],
    execution: [
      'Push and pull the handles smoothly in sync with the gliding leg stride.',
      'Keep heels planted on the pedals throughout the ellipse to avoid calf cramping.',
      'Adjust incline and resistance evenly to keep cadence smooth without bouncing.',
    ],
    cues: [
      'Keep heels planted',
      'Push and pull evenly',
      'Stand tall through stride',
    ],
    mistakes: [
      'Rising onto the toes on every forward pedal stroke',
      'Setting resistance so low the flywheel spins out of control',
      'Slouching forward onto the center console',
    ],
  },

  'stationary-bike': {
    exerciseId: 'stationary-bike',
    archetype: 'cardio_erg_station',
    params: { implement: 'machine', variant: 'bike' },
    dominantView: 'front',
    tempo: 'Steady cadence · 75-90 RPM',
    breathing: 'Controlled nasal-oral breathing matched to effort zone.',
    setup: [
      'Set seat height to level with the hip crest so the knee bends slightly at full extension.',
      'Adjust fore-aft saddle position so the front knee aligns over the pedal spindle at 3 o clock.',
      'Secure foot straps snug without restricting circulation.',
    ],
    execution: [
      'Drive smoothly through the ball of the foot while keeping ankles stable.',
      'Maintain a neutral spine and light grip on the handlebars.',
      'Increase resistance gradually rather than bouncing in the saddle at high RPM.',
    ],
    cues: [
      'Slight knee bend bottom',
      'Light grip on bars',
      'Even left-right push',
    ],
    mistakes: [
      'Bouncing up and down on the seat from excessive RPM and low resistance',
      'Saddle height too low causing anterior knee compression',
      'Rounding the upper back and locking the elbows',
    ],
  },

  'incline-walking': {
    exerciseId: 'incline-walking',
    archetype: 'cardio_locomotion',
    params: { implement: 'machine', variant: 'incline', benchAngleDeg: 10 },
    dominantView: 'back',
    tempo: 'Brisk walking pace · full heel-to-toe roll',
    breathing: 'Deep, steady nasal or rhythmic mouth breathing at conversational-to-tempo pace.',
    setup: [
      'Set treadmill incline between 6% and 12% and start at a comfortable walking speed.',
      'Stand tall and lean slightly forward from the ankles to match the belt slope.',
      'Keep hands completely free off the rails so arms swing naturally.',
    ],
    execution: [
      'Strike smoothly and push through the heel and glute as the leg passes behind you.',
      'Drive elbows rhythmically forward and back to assist uphill momentum.',
      'Keep stride length natural rather than over-reaching uphill.',
    ],
    cues: [
      'Hands off the rails',
      'Push through glutes',
      'Match slope from ankles',
    ],
    mistakes: [
      'Grabbing the front console and leaning backward perpendicular to the belt',
      'Setting speed too fast so posture breaks into awkward jogging',
      'Walking purely on the toes without heel engagement',
    ],
  },

  'outdoor-run': {
    exerciseId: 'outdoor-run',
    archetype: 'cardio_locomotion',
    params: { implement: 'bodyweight', variant: 'run', benchAngleDeg: 0 },
    dominantView: 'front',
    tempo: 'Elastic cadence · 170-185 steps/min',
    breathing: 'Rhythmic belly breathing synced to footstrikes; relax jaw and shoulders.',
    setup: [
      'Begin with a 3-5 minute brisk walk or easy jog to warm ankles and hips.',
      'Stack head, ribs, and pelvis tall with a gentle forward fall from the ankles.',
      'Bend elbows near 90 degrees and keep hands loosely cupped.',
    ],
    execution: [
      'Pull feet cleanly underneath the hips and keep ground contact brief and springy.',
      'Swing arms straight forward and back without twisting across the chest.',
      'Scan 15-20 meters ahead to anticipate terrain changes while staying relaxed.',
    ],
    cues: [
      'Quick light steps',
      'Fall from the ankles',
      'Shoulders loose and low',
    ],
    mistakes: [
      'Heel-striking heavily far in front of the center of mass',
      'Tensing shoulders up toward the ears as fatigue builds',
      'Starting too fast before aerobic rhythm settles',
    ],
  },

  'jump-rope': {
    exerciseId: 'jump-rope',
    archetype: 'cardio_locomotion',
    params: { implement: 'bodyweight', variant: 'jump_rope' },
    dominantView: 'back',
    tempo: 'Crisp elastic rebound · 110-140 jumps/min',
    breathing: 'Short, steady nasal-oral breaths; avoid holding breath during fast sets.',
    setup: [
      'Size the rope so handles reach roughly armpit height when standing on the center.',
      'Pin elbows close to the ribs with wrists slightly forward of the hips.',
      'Stand tall on the balls of the feet with knees softly unlocked.',
    ],
    execution: [
      'Turn the rope strictly with small, crisp wrist circles rather than wide arm swings.',
      'Jump only 2-3 centimeters off the floor—just enough to clear the cord.',
      'Land softly on the forefeet with calves acting like springy shock absorbers.',
    ],
    cues: [
      'Small wrist circles',
      'Minimal jump height',
      'Elbows tucked in',
    ],
    mistakes: [
      'Flaring arms out wide and swinging from the shoulders',
      'Tucking knees high or kicking heels back on every jump',
      'Landing stiff-legged on flat heels',
    ],
  },

  swimming: {
    exerciseId: 'swimming',
    archetype: 'cardio_erg_station',
    params: { implement: 'bodyweight', variant: 'swimming' },
    dominantView: 'back',
    tempo: 'Long glide · 3:1 or 2:1 bilateral breathing rhythm',
    breathing: 'Exhale steadily underwater through nose/mouth; turn head smoothly to inhale in the pocket.',
    setup: [
      'Push off the wall in a tight overhead streamline before starting your first stroke.',
      'Keep head neutral looking slightly downward so hips and legs float high.',
      'Engage the core gently to connect shoulder rotation with hip roll.',
    ],
    execution: [
      'Reach forward into full extension, catch the water with a high elbow, and pull past the hip.',
      'Rotate the torso smoothly side-to-side around the spine axis on each stroke.',
      'Maintain a compact, steady flutter kick from the hips with relaxed ankles.',
    ],
    cues: [
      'High-elbow catch',
      'Rotate from hips',
      'Exhale fully underwater',
    ],
    mistakes: [
      'Lifting the head high to breathe, causing the hips and legs to sink',
      'Crossing the reaching hand across the center line on entry',
      'Kicking excessively from the knees instead of the hips',
    ],
  },

  'assault-bike': {
    exerciseId: 'assault-bike',
    archetype: 'cardio_erg_station',
    params: { implement: 'machine', variant: 'air_bike' },
    dominantView: 'front',
    tempo: 'Synchronized push-pull-pedal · smooth or sprint cadence',
    breathing: 'Big, rhythmic breaths matching arm-leg drive; keep chest open under fatigue.',
    setup: [
      'Set seat height so the knee retains a slight bend at the bottom of the pedal stroke.',
      'Grip both moving handles firmly and plant feet centered on the pedals.',
      'Brace the core upright so upper-body push-pull force transfers into the pedals.',
    ],
    execution: [
      'Coordinate opposing arm push-pull with rhythmic leg drive around the pedal circle.',
      'Share workload evenly between upper and lower body so neither burns out early.',
      'Hold steady posture even during high-wattage sprint intervals.',
    ],
    cues: [
      'Push, pull, and pedal',
      'Stay tall in saddle',
      'Even upper-lower split',
    ],
    mistakes: [
      'Letting arms ride passively while only the legs work',
      'Swinging the torso wildly side-to-side during sprints',
      'Setting the seat too low and cramping the hips',
    ],
  },

  'ski-erg': {
    exerciseId: 'ski-erg',
    archetype: 'cardio_erg_station',
    params: { implement: 'machine', variant: 'skierg' },
    dominantView: 'back',
    tempo: '1s powerful pull · 2s tall reach recovery',
    breathing: 'Exhale forcefully as handles drive past the hips; inhale while reaching tall.',
    setup: [
      'Stand an arm-length back from the column with feet hip-width apart.',
      'Reach arms high overhead into the handles with ribs stacked over hips.',
      'Set damper between 4 and 7 depending on sprint versus aerobic pacing.',
    ],
    execution: [
      'Initiate the pull by driving hands down with lats and abs as the hips hinge back.',
      'Keep elbows softly bent and finish the stroke with hands sweeping past the thighs.',
      'Extend hips tall and float the arms back overhead smoothly on the recovery.',
    ],
    cues: [
      'Crunch ribs down',
      'Hands sweep past hips',
      'Hinge, do not squat',
    ],
    mistakes: [
      'Dropping into a deep squat instead of an athletic hip hinge',
      'Pulling strictly with triceps while torso stays completely upright',
      'Standing too close to the flywheel column',
    ],
  },

  'sled-push': {
    exerciseId: 'sled-push',
    archetype: 'cardio_locomotion',
    params: { implement: 'machine', variant: 'sled' },
    dominantView: 'front',
    tempo: 'Powerful alternating stride · steady forward drive',
    breathing: 'Short, pressurized exhales every 2-3 steps behind a tight torso brace.',
    setup: [
      'Grip the vertical sled poles at chest-to-shoulder height with elbows slightly bent or locked.',
      'Lean torso forward to ~45 degrees with head neutral and spine flat.',
      'Step back into a staggered sprinter stance with heels slightly lifted.',
    ],
    execution: [
      'Drive powerfully through the ball of the rear foot to extend ankle, knee, and hip.',
      'Take deliberate, even steps while keeping hips low and aligned behind the sled.',
      'Keep arms locked in position rather than pushing and pulling the poles.',
    ],
    cues: [
      'Drive ground backward',
      'Keep torso angle steady',
      'Brace core like plank',
    ],
    mistakes: [
      'Popping the torso upright so horizontal drive force is lost',
      'Allowing the lower back to sag under heavy sled loads',
      'Taking short, choppy steps on tip-toes without full hip extension',
    ],
  },

  'battle-ropes': {
    exerciseId: 'battle-ropes',
    archetype: 'cardio_locomotion',
    params: { implement: 'bodyweight', variant: 'ropes' },
    dominantView: 'front',
    tempo: 'Rapid continuous waves · steady shoulder rhythm',
    breathing: 'Continuous rhythmic breathing—never hold breath during high-speed waves.',
    setup: [
      'Anchor the rope midpoint and step in slightly so gentle slack allows wave travel.',
      'Sit into an athletic quarter-squat with feet shoulder-width and spine flat.',
      'Hold rope ends with a neutral handshake grip just outside the hips.',
    ],
    execution: [
      'Alternate arms briskly up and down from the shoulders to send waves to the anchor.',
      'Keep the hips, knees, and torso quiet so energy transfers cleanly into the ropes.',
      'Maintain consistent wave amplitude across the full work interval.',
    ],
    cues: [
      'Send waves to anchor',
      'Keep hips low and still',
      'Breathe through rhythm',
    ],
    mistakes: [
      'Standing too far back so the rope is pulled taut with no wave slack',
      'Standing straight-legged and bouncing the lower back',
      'Shrugging the shoulders up toward the ears',
    ],
  },

  'outdoor-walk': {
    exerciseId: 'outdoor-walk',
    archetype: 'cardio_locomotion',
    params: { implement: 'bodyweight', variant: 'walk', benchAngleDeg: 0 },
    dominantView: 'front',
    tempo: 'Brisk steady cadence · 100-125 steps/min',
    breathing: 'Relaxed, deep nasal breathing at a steady conversational rhythm.',
    setup: [
      'Stand tall with crown of the head lifted, shoulders relaxed, and core lightly braced.',
      'Allow arms to hang loosely or bend elbows gently for brisk pacing.',
      'Look forward down the path rather than down at the ground.',
    ],
    execution: [
      'Land softly on the heel and roll smoothly through the midfoot to toe-off.',
      'Push cleanly off the back foot to engage glutes and calves.',
      'Swing opposite arm and leg naturally to keep stride smooth and effortless.',
    ],
    cues: [
      'Heel to toe roll',
      'Push off back foot',
      'Relaxed natural arm swing',
    ],
    mistakes: [
      'Overstriding forward and locking the front knee at heel strike',
      'Hunching shoulders forward while looking down at a phone',
      'Shuffling flat-footed without pushing off the rear toes',
    ],
  },
});

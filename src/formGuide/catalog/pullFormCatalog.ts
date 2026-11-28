import type { ExerciseFormGuide } from '../types';

export const PULL_FORM_CATALOG: Readonly<Record<string, ExerciseFormGuide>> =
  Object.freeze({
    'barbell-row': {
      exerciseId: 'barbell-row',
      archetype: 'horizontal_row',
      params: { implement: 'barbell', grip: 'pronated' },
      dominantView: 'back',
      tempo: '2s lower · 1s squeeze · 1s row',
      breathing: 'Brace core and inhale before pulling; exhale as bar touches torso.',
      setup: [
        'Hinge hips back to a 45-degree torso angle with knees softly bent.',
        'Grip the bar just outside shoulder width with wrists neutral and lats engaged.',
        'Keep spine neutral from crown to tailbone before lifting bar off hooks or shins.',
      ],
      execution: [
        'Drive elbows back toward your hips to pull the bar into your lower sternum.',
        'Squeeze shoulder blades together for one full beat without jerking your chest up.',
        'Lower the bar under control along your thighs until arms reach full extension.',
      ],
      cues: [
        'Pull to the lower ribs',
        'Elbows track back, not out',
        'Lock torso angle steady',
      ],
      mistakes: [
        'Using excessive hip heave to swing the barbell upward.',
        'Rounding the lumbar spine as fatigue builds mid-set.',
        'Shrugging traps toward ears instead of depressing scapulae.',
      ],
    },

    'lat-pulldown': {
      exerciseId: 'lat-pulldown',
      archetype: 'vertical_pull',
      params: { implement: 'cable', stance: 'seated', grip: 'wide' },
      dominantView: 'back',
      tempo: '2-3s raise · 1s pause · 1s pull',
      breathing: 'Inhale at full overhead stretch; exhale while driving elbows down.',
      setup: [
        'Lock thighs snugly under the knee pad with feet planted flat on the floor.',
        'Grip the bar wider than shoulders using a thumbless or relaxed hook grip.',
        'Lean torso back roughly 10-15 degrees and lift chest toward the pulley.',
      ],
      execution: [
        'Initiate by depressing shoulder blades, then drive elbows straight toward your hips.',
        'Pull the bar down to upper chest height while keeping forearms vertical.',
        'Control the cable back overhead until lats stretch fully without shrugging wildly.',
      ],
      cues: [
        'Elbows to back pockets',
        'Lead with the chest',
        'Full overhead lat stretch',
      ],
      mistakes: [
        'Swinging the torso far backward into a horizontal cable row.',
        'Pulling the bar behind the neck, stressing shoulder capsules.',
        'Letting elbows flare behind the torso at the bottom.',
      ],
    },

    'pull-ups': {
      exerciseId: 'pull-ups',
      archetype: 'vertical_pull',
      params: { implement: 'bodyweight', stance: 'hanging', grip: 'pronated' },
      dominantView: 'back',
      tempo: '2-3s lower · 1s hold · 1s pull',
      breathing: 'Brace glutes and inhale at dead hang; exhale as chin clears bar.',
      setup: [
        'Grip the bar slightly wider than shoulder width with palms facing forward.',
        'Hang with arms straight, ribs tucked down, and legs crossed or slightly forward.',
        'Avoid swinging by squeezing glutes and quads in a tight hollow body line.',
      ],
      execution: [
        'Depress shoulder blades first, then drive elbows down toward your ribcage.',
        'Pull chest toward the bar until your chin rises cleanly over bar height.',
        'Lower slowly to a full dead-hang elbow extension on every single rep.',
      ],
      cues: [
        'Chest up to the bar',
        'Break the bar down',
        'Own the bottom dead hang',
      ],
      mistakes: [
        'Kipping knees upward or kicking legs for upward momentum.',
        'Stopping short of full elbow extension at the bottom.',
        'Curling shoulders forward at the top to reach with the chin.',
      ],
    },

    'chin-ups': {
      exerciseId: 'chin-ups',
      archetype: 'vertical_pull',
      params: { implement: 'bodyweight', stance: 'hanging', grip: 'supinated' },
      dominantView: 'back',
      tempo: '2-3s lower · 1s squeeze · 1s pull',
      breathing: 'Inhale in the hang; exhale smoothly through the top half of the pull.',
      setup: [
        'Grab the bar shoulder-width with palms facing toward you (supinated grip).',
        'Start from a tall active hang with ears clear of shoulders and core braced.',
        'Point toes slightly forward in a controlled hollow-body leg position.',
      ],
      execution: [
        'Drive elbows straight down in front of your torso while flexing lats and biceps.',
        'Lift collarbone toward the bar until chin clears cleanly without neck craning.',
        'Descend under control until elbows straighten completely at the bottom.',
      ],
      cues: [
        'Drive elbows down front',
        'Collarbone to the bar',
        'Control the negative',
      ],
      mistakes: [
        'Craning the chin forward over the bar on partial reps.',
        'Letting shoulders roll inward at peak contraction.',
        'Dropping rapidly into the bottom shoulder joint.',
      ],
    },

    'seated-cable-row': {
      exerciseId: 'seated-cable-row',
      archetype: 'horizontal_row',
      params: { implement: 'cable', stance: 'seated', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2s reach · 1s squeeze · 1s row',
      breathing: 'Inhale during forward reach; exhale as handle meets your midriff.',
      setup: [
        'Brace feet against the platform with knees slightly unlocked, not locked out.',
        'Grasp the V-bar or neutral handle and sit tall with a proud chest.',
        'Allow scapulae to protract slightly forward while keeping lower back neutral.',
      ],
      execution: [
        'Pull the handle smoothly toward your navel while keeping torso nearly upright.',
        'Retract shoulder blades together at the end range without leaning far back.',
        'Extend arms forward under tension to feel a controlled mid-back stretch.',
      ],
      cues: [
        'Row to the belly button',
        'Keep torso quiet',
        'Stretch scapulae forward cleanly',
      ],
      mistakes: [
        'Rocking torso backward and forward like a rowing ergometer.',
        'Pulling high toward the collarbone with elevated shoulders.',
        'Rounding the lumbar spine on the forward reach.',
      ],
    },

    'dumbbell-row': {
      exerciseId: 'dumbbell-row',
      archetype: 'horizontal_row',
      params: { implement: 'dumbbell', grip: 'neutral', unilateral: true },
      dominantView: 'back',
      tempo: '2s lower · 1s pause · 1s row',
      breathing: 'Inhale at bottom stretch; exhale as elbow drives past the hip.',
      setup: [
        'Plant one hand and same-side knee on a bench, or stagger feet beside a rack.',
        'Keep torso nearly parallel to the floor with a flat, braced spine.',
        'Let the working arm hang straight down so the lat lengthens fully.',
      ],
      execution: [
        'Arc the dumbbell back toward your hip pocket rather than straight up to chest.',
        'Pause at the top with upper arm tight to your flank and shoulder blade retracted.',
        'Lower along the same curved path until the scapula glides gently forward.',
      ],
      cues: [
        'Sweep weight toward hip',
        'Square hips to floor',
        'No torso twisting',
      ],
      mistakes: [
        'Rotating the chest open to yank heavier weight upward.',
        'Pulling straight up into the armpit with flared elbow.',
        'Letting the supporting shoulder collapse toward the bench.',
      ],
    },

    'bicep-curl': {
      exerciseId: 'bicep-curl',
      archetype: 'elbow_curl',
      params: { implement: 'dumbbell', grip: 'supinated' },
      dominantView: 'front',
      tempo: '2-3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale at the bottom; exhale as forearms rise past 90 degrees.',
      setup: [
        'Stand tall with feet hip-width, ribs stacked over pelvis, and knees soft.',
        'Hold dumbbells beside your hips with palms facing forward or starting neutral.',
        'Pin upper arms lightly to your sides without jamming elbows backward.',
      ],
      execution: [
        'Flex at the elbow and supinate pinkies up as dumbbells arc toward shoulders.',
        'Squeeze biceps firmly at peak flexion without swinging elbows forward.',
        'Lower slowly through full extension until triceps engage gently at the bottom.',
      ],
      cues: [
        'Pin upper arms steady',
        'Turn pinkies outward',
        'Full bottom stretch',
      ],
      mistakes: [
        'Leaning torso back to heave heavy dumbbells off the hips.',
        'Drifting elbows far forward to turn the curl into a front raise.',
        'Dropping weights too fast through the bottom half.',
      ],
    },

    'hammer-curl': {
      exerciseId: 'hammer-curl',
      archetype: 'elbow_curl',
      params: { implement: 'dumbbell', variant: 'hammer', grip: 'neutral' },
      dominantView: 'front',
      tempo: '2s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale with arms extended; exhale smoothly as thumbs rise.',
      setup: [
        'Stand upright holding dumbbells at your sides with a palms-in neutral grip.',
        'Brace abs and glutes so the torso stays motionless throughout the set.',
        'Keep wrists straight and aligned with forearms from start to finish.',
      ],
      execution: [
        'Curl dumbbells upward with thumbs leading and palms facing inward throughout.',
        'Pause briefly near shoulder height to squeeze brachialis and brachioradialis.',
        'Lower under steady control to full arm extension without bouncing.',
      ],
      cues: [
        'Thumbs lead the path',
        'Keep wrists neutral',
        'Zero body swing',
      ],
      mistakes: [
        'Rotating wrists into supination instead of holding neutral.',
        'Swinging hips forward to initiate the lift.',
        'Cutting the bottom third of the range of motion short.',
      ],
    },

    'cable-bicep-curl': {
      exerciseId: 'cable-bicep-curl',
      archetype: 'elbow_curl',
      params: { implement: 'cable', cableOrigin: 'low', grip: 'supinated' },
      dominantView: 'front',
      tempo: '2-3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale at extended arm tension; exhale as bar curls toward shoulders.',
      setup: [
        'Attach a straight or EZ bar to a low pulley and step one foot back cleanly.',
        'Hold the bar shoulder-width with palms facing up and cables taut.',
        'Set shoulders down and lock upper arms just in front of your ribcage.',
      ],
      execution: [
        'Curl the handle upward along a smooth arc without lifting elbows high.',
        'Contract biceps hard at the top while keeping constant cable tension.',
        'Resist the stack all the way down until elbows reach full extension.',
      ],
      cues: [
        'Keep tension at bottom',
        'Elbows stay anchored',
        'Smooth controlled eccentric',
      ],
      mistakes: [
        'Standing too close so the cable rubs forearms or loses tension.',
        'Leaning backward as the weight gets heavier.',
        'Cocking wrists back at peak contraction.',
      ],
    },

    'face-pull': {
      exerciseId: 'face-pull',
      archetype: 'rear_delt_isolation',
      params: {
        implement: 'cable',
        variant: 'face_pull',
        cableOrigin: 'high',
        grip: 'rope',
      },
      dominantView: 'back',
      tempo: '2s extend · 1s hold · 1s pull',
      breathing: 'Inhale as arms reach forward; exhale as hands pull beside ears.',
      setup: [
        'Set a rope attachment at upper-chest to eye height and take a staggered stance.',
        'Grip the rope ends with thumbs pointing backward toward your shoulders.',
        'Step back until arms extend cleanly with light tension on the stack.',
      ],
      execution: [
        'Pull the center of the rope toward your forehead while spreading the ends wide.',
        'Externally rotate forearms so knuckles finish beside your ears in a double-bicep pose.',
        'Hold the rear-delt squeeze for one count before returning smoothly forward.',
      ],
      cues: [
        'Thumbs point behind you',
        'Hands beat elbows back',
        'Pull apart to forehead',
      ],
      mistakes: [
        'Leading with elbows while hands stay forward in internal rotation.',
        'Loading too heavy and leaning far backward to move the stack.',
        'Shrugging upper traps up toward the ears.',
      ],
    },

    'machine-row': {
      exerciseId: 'machine-row',
      archetype: 'horizontal_row',
      params: {
        implement: 'machine',
        variant: 'chest_supported',
        stance: 'seated',
        grip: 'neutral',
      },
      dominantView: 'back',
      tempo: '2s return · 1s squeeze · 1s row',
      breathing: 'Inhale during forward stretch; exhale while driving elbows behind torso.',
      setup: [
        'Adjust seat height so handles align with your mid-chest when seated.',
        'Press sternum firmly against the chest pad with feet braced steadily.',
        'Grip neutral or pronated handles and allow shoulder blades to reach forward.',
      ],
      execution: [
        'Drive elbows straight back while keeping your sternum glued to the pad.',
        'Pinch shoulder blades together cleanly for one second at peak contraction.',
        'Return the handles slowly until upper back and lats stretch fully.',
      ],
      cues: [
        'Keep chest glued to pad',
        'Sweep elbows backward',
        'Pause at full squeeze',
      ],
      mistakes: [
        'Peeling chest off the support pad to jerk the weight back.',
        'Setting the seat too low, forcing traps to take over.',
        'Letting the weight stack slam between repetitions.',
      ],
    },

    't-bar-row': {
      exerciseId: 't-bar-row',
      archetype: 'horizontal_row',
      params: { implement: 'barbell', variant: 't_bar', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2s lower · 1s pause · 1s row',
      breathing: 'Brace and inhale before pulling; exhale as plates reach chest.',
      setup: [
        'Straddle the landmine bar with a V-handle hooked securely under the sleeve.',
        'Hinge hips back to a 45-degree torso angle with knees bent and shins vertical.',
        'Keep lower back locked flat and chest lifted before lifting the bar clear.',
      ],
      execution: [
        'Pull the handle into your lower chest by driving elbows high and tight.',
        'Squeeze rhomboids and lats at the top without bobbing torso upright.',
        'Lower until arms extend fully while maintaining tension through the hinge.',
      ],
      cues: [
        'Hinge hips, hold angle',
        'Drive elbows past ribs',
        'Use smaller plates for range',
      ],
      mistakes: [
        'Using oversized 20-kg plates that hit the chest and cut range.',
        'Standing progressively upright each rep as weight feels heavy.',
        'Rounding the upper and lower spine at the bottom.',
      ],
    },

    'reverse-pec-deck': {
      exerciseId: 'reverse-pec-deck',
      archetype: 'rear_delt_isolation',
      params: { implement: 'machine', stance: 'seated', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2s return · 1s squeeze · 1s sweep',
      breathing: 'Inhale as arms close together; exhale as you sweep arms wide.',
      setup: [
        'Set the machine arms far back and adjust seat so handles sit at shoulder height.',
        'Sit facing the backrest with chest resting lightly on the front pad.',
        'Grasp the neutral or pronated handles with soft, barely bent elbows.',
      ],
      execution: [
        'Sweep hands outward in a wide horizontal arc by pushing through rear delts.',
        'Stop just past torso line and hold briefly without slamming scapulae together.',
        'Control the arms forward until handles nearly meet without losing tension.',
      ],
      cues: [
        'Push hands wide apart',
        'Depress shoulders down',
        'Sweep, do not row',
      ],
      mistakes: [
        'Bending elbows deeply and turning the movement into a row.',
        'Pinching scapulae too aggressively and overpowering rear delts.',
        'Lifting torso away from the pad to complete the sweep.',
      ],
    },

    'dumbbell-rear-delt-fly': {
      exerciseId: 'dumbbell-rear-delt-fly',
      archetype: 'rear_delt_isolation',
      params: { implement: 'dumbbell', variant: 'bent_fly', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2s lower · 1s pause · 1s raise',
      breathing: 'Inhale at bottom hang; exhale as dumbbells sweep outward.',
      setup: [
        'Hinge hips back until torso is nearly parallel to the floor with flat spine.',
        'Hold light dumbbells beneath your chest with palms facing each other.',
        'Keep a fixed slight bend in both elbows and gaze softly at the floor.',
      ],
      execution: [
        'Sweep dumbbells out to the sides in a wide arc until arms align with shoulders.',
        'Lead with the pinky side of the hands while keeping traps relaxed.',
        'Lower weights slowly under control without letting them swing together.',
      ],
      cues: [
        'Reach wide toward walls',
        'Keep neck long and loose',
        'Hold torso angle fixed',
      ],
      mistakes: [
        'Using momentum from the lower back to bounce weights up.',
        'Sweeping arms backward toward hips instead of straight out.',
        'Picking dumbbells too heavy for rear-delt isolation.',
      ],
    },

    'straight-arm-pulldown': {
      exerciseId: 'straight-arm-pulldown',
      archetype: 'pullover',
      params: {
        implement: 'cable',
        cableOrigin: 'high',
        grip: 'pronated',
        variant: 'straight_arm',
      },
      dominantView: 'back',
      tempo: '2-3s raise · 1s squeeze · 1s pull',
      breathing: 'Inhale during overhead reach; exhale as bar sweeps down to thighs.',
      setup: [
        'Attach a straight bar or long rope to a high pulley and step back two paces.',
        'Hinge hips slightly back with a braced core and elbows locked near straight.',
        'Start with arms angled overhead so lats experience a deep stretch.',
      ],
      execution: [
        'Sweep hands down in a wide arc using lats until the bar touches upper thighs.',
        'Drive chest tall and hold peak lat contraction for one beat.',
        'Control the bar back overhead along the arc without bending elbows into a pushdown.',
      ],
      cues: [
        'Sweep from the armpits',
        'Keep elbow angle fixed',
        'Stop at thigh contact',
      ],
      mistakes: [
        'Flexing and extending elbows like a tricep pushdown.',
        'Standing completely upright and limiting overhead lat stretch.',
        'Hunching shoulders forward at the bottom of the arc.',
      ],
    },

    'incline-dumbbell-curl': {
      exerciseId: 'incline-dumbbell-curl',
      archetype: 'elbow_curl',
      params: {
        implement: 'dumbbell',
        variant: 'incline',
        benchAngleDeg: 45,
        grip: 'supinated',
      },
      dominantView: 'front',
      tempo: '3s lower · 1s stretch · 1s curl',
      breathing: 'Inhale at full bottom hang; exhale smoothly through the upward curl.',
      setup: [
        'Set an incline bench to 45-60 degrees and press back and head flat against it.',
        'Let dumbbells hang vertically behind your torso with arms fully extended.',
        'Keep shoulders pulled back against the pad so long head biceps stay lengthened.',
      ],
      execution: [
        'Curl dumbbells upward while keeping upper arms pointed straight toward the floor.',
        'Supinate palms fully at the top without dragging elbows forward.',
        'Lower for three full seconds into a deep stretch at the bottom.',
      ],
      cues: [
        'Keep elbows behind torso',
        'Pause in bottom stretch',
        'Shoulder blades stay pinned',
      ],
      mistakes: [
        'Swinging elbows forward at the start to clear the stretch.',
        'Setting the bench too upright, losing shoulder extension.',
        'Rolling shoulders off the pad at peak flexion.',
      ],
    },

    'preacher-curl': {
      exerciseId: 'preacher-curl',
      archetype: 'elbow_curl',
      params: { implement: 'barbell', variant: 'preacher', grip: 'supinated' },
      dominantView: 'front',
      tempo: '3s lower · 1s pause · 1s curl',
      breathing: 'Inhale as bar lowers down the pad; exhale as you curl upward.',
      setup: [
        'Adjust seat height so armpits rest snugly over the top edge of the angled pad.',
        'Grip the barbell shoulder-width with palms up and wrists straight.',
        'Press back of both upper arms flat into the pad before initiating.',
      ],
      execution: [
        'Curl the barbell smoothly upward until forearms approach vertical, avoiding lockout.',
        'Pause just shy of vertical so gravity still loads the biceps.',
        'Lower slowly down the pad to near-full extension without hyperextending elbows.',
      ],
      cues: [
        'Triceps stay glued down',
        'Stop before vertical rest',
        'Slow controlled bottom',
      ],
      mistakes: [
        'Lifting elbows off the pad to cheat the bar higher.',
        'Bouncing aggressively out of full elbow lockout at the bottom.',
        'Rolling hips back off the seat on heavy reps.',
      ],
    },

    'machine-preacher-curl': {
      exerciseId: 'machine-preacher-curl',
      archetype: 'elbow_curl',
      params: {
        implement: 'machine',
        variant: 'preacher',
        stance: 'seated',
        grip: 'supinated',
      },
      dominantView: 'front',
      tempo: '3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale during descent; exhale smoothly as handles lift toward chin.',
      setup: [
        'Align elbow joints precisely with the machine pivot axis using the seat pin.',
        'Tuck armpits cleanly over the pad edge and grip the handles palms-up.',
        'Keep shoulders relaxed down away from ears with chest steady.',
      ],
      execution: [
        'Flex elbows to pull handles smoothly upward in the guided cam arc.',
        'Squeeze biceps firmly at peak flexion without lifting shoulders off the pad.',
        'Lower under steady control to nearly straight arms without dropping the stack.',
      ],
      cues: [
        'Align elbow with pivot',
        'Push back of arms down',
        'Keep wrists flat',
      ],
      mistakes: [
        'Sitting too high or low so elbows drift off the cam axis.',
        'Cocking wrists back to pull the final inches.',
        'Snapping elbows into hard hyperextension at the bottom.',
      ],
    },

    'cable-hammer-curl': {
      exerciseId: 'cable-hammer-curl',
      archetype: 'elbow_curl',
      params: {
        implement: 'cable',
        variant: 'hammer',
        cableOrigin: 'low',
        grip: 'rope',
      },
      dominantView: 'front',
      tempo: '2-3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale at full extension; exhale as thumbs pull toward shoulders.',
      setup: [
        'Attach a rope to a low pulley and step back enough to keep cable taut.',
        'Grasp the rope ends with a neutral palms-facing grip and soft knees.',
        'Anchor upper arms gently against your flanks before curling.',
      ],
      execution: [
        'Curl the rope upward with thumbs pointing up and wrists locked neutral.',
        'Split the rope slightly outward at the top to peak brachioradialis tension.',
        'Lower slowly until elbows extend without letting the weight plates touch.',
      ],
      cues: [
        'Thumbs point straight up',
        'Constant cable pull',
        'Upper arms stay quiet',
      ],
      mistakes: [
        'Flaring elbows out wide as the rope approaches chest height.',
        'Leaning torso back to move the stack.',
        'Bending wrists downward at the top.',
      ],
    },

    'dumbbell-shrug': {
      exerciseId: 'dumbbell-shrug',
      archetype: 'shrug_and_carry',
      params: { implement: 'dumbbell', variant: 'shrug', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2s lower · 1-2s hold · 1s shrug',
      breathing: 'Inhale at bottom hang; exhale as shoulders elevate toward ears.',
      setup: [
        'Stand tall holding dumbbells at your sides with arms relaxed and straight.',
        'Brace core and glutes, keeping head neutral rather than poked forward.',
        'Set dumbbells slightly beside thighs rather than drifting behind hips.',
      ],
      execution: [
        'Elevate shoulder blades straight up and slightly back toward your ears.',
        'Hold peak trap contraction for one to two full seconds at the top.',
        'Lower weights slowly until traps lengthen completely without dropping posture.',
      ],
      cues: [
        'Straight up, slight back',
        'Hold the top squeeze',
        'Keep arms like hooks',
      ],
      mistakes: [
        'Rolling shoulders in big circles instead of a clean vertical path.',
        'Bending elbows to curl the dumbbells upward.',
        'Jutting the chin forward like a turtle on heavy sets.',
      ],
    },

    'barbell-shrug': {
      exerciseId: 'barbell-shrug',
      archetype: 'shrug_and_carry',
      params: { implement: 'barbell', variant: 'shrug', grip: 'pronated' },
      dominantView: 'back',
      tempo: '2s lower · 1-2s hold · 1s shrug',
      breathing: 'Brace core and inhale at hang; exhale into the top squeeze.',
      setup: [
        'Stand hip-width holding a barbell just outside thighs with an overhand grip.',
        'Keep elbows straight, knees unlocked, and spine stacked tall.',
        'Set chest proudly so the bar hangs cleanly without dragging thighs.',
      ],
      execution: [
        'Shrug shoulders straight upward toward your ears without bending elbows.',
        'Pause clearly at peak elevation to maximize upper-trap fiber recruitment.',
        'Lower the bar under control to a full scapular depression stretch.',
      ],
      cues: [
        'Arms stay straight cables',
        'Pause one full second',
        'Zero hip bounce',
      ],
      mistakes: [
        'Dipping knees to bounce heavy barbell weight upward.',
        'Doing rapid micro-pulses with almost zero range of motion.',
        'Pushing head forward to mimic higher shoulder elevation.',
      ],
    },

    'lat-pulldown-machine': {
      exerciseId: 'lat-pulldown-machine',
      archetype: 'vertical_pull',
      params: { implement: 'machine', stance: 'seated', grip: 'wide' },
      dominantView: 'back',
      tempo: '2-3s raise · 1s pause · 1s pull',
      breathing: 'Inhale at overhead reach; exhale as handles drive down to shoulders.',
      setup: [
        'Adjust seat and thigh pad so knees anchor securely under load.',
        'Grasp the overhead machine handles comfortably and sit with chest tall.',
        'Allow shoulder blades to elevate slightly at the top for full lat stretch.',
      ],
      execution: [
        'Pull the independent lever arms down and slightly inward toward upper chest.',
        'Squeeze lats tightly at bottom alignment without hunching forward.',
        'Guide the arms smoothly overhead along the fixed arc until fully lengthened.',
      ],
      cues: [
        'Follow the machine arc',
        'Keep chest lifted tall',
        'Stretch high at top',
      ],
      mistakes: [
        'Pulling arms down so far that wrists drop and elbows roll backward.',
        'Leaning way back to turn the lever path into a row.',
        'Releasing control so plates crash on every rep.',
      ],
    },

    'close-grip-lat-pulldown': {
      exerciseId: 'close-grip-lat-pulldown',
      archetype: 'vertical_pull',
      params: { implement: 'cable', stance: 'seated', grip: 'close' },
      dominantView: 'back',
      tempo: '2-3s raise · 1s squeeze · 1s pull',
      breathing: 'Inhale overhead; exhale as V-bar or close grip reaches sternum.',
      setup: [
        'Attach a neutral V-handle or close parallel bar to the overhead cable.',
        'Lock knees under the thigh pad and lean back slightly from the hips.',
        'Extend arms fully overhead so lower lats open into a deep stretch.',
      ],
      execution: [
        'Drive elbows straight down tight to your ribcage toward your navel.',
        'Touch the handle gently to your upper sternum while keeping chest proud.',
        'Control the return overhead until arms straighten and scapulae rise cleanly.',
      ],
      cues: [
        'Elbows tight to ribs',
        'Drive sternum to handle',
        'Maximize overhead stretch',
      ],
      mistakes: [
        'Swinging backward past 25 degrees into a seated row.',
        'Flaring elbows wide away from the torso.',
        'Cutting the top extension short before lats stretch.',
      ],
    },

    'single-arm-lat-pulldown': {
      exerciseId: 'single-arm-lat-pulldown',
      archetype: 'vertical_pull',
      params: {
        implement: 'cable',
        stance: 'seated',
        grip: 'neutral',
        unilateral: true,
      },
      dominantView: 'back',
      tempo: '2-3s raise · 1s squeeze · 1s pull',
      breathing: 'Inhale at top reach; exhale as elbow tucks into your side.',
      setup: [
        'Attach a single D-handle overhead and anchor thighs firmly under the pad.',
        'Brace your free hand on the seat or thigh pad to stabilize your torso.',
        'Rotate palm naturally from pronated at top toward neutral at bottom.',
      ],
      execution: [
        'Pull the elbow downward in front of your hip while keeping shoulder depressed.',
        'Squeeze the working lat hard at side-rib level without side-bending wildly.',
        'Reach smoothly back up toward the pulley until lat and teres major lengthen.',
      ],
      cues: [
        'Elbow to front hip',
        'Rotate palm naturally',
        'Keep ribs stacked level',
      ],
      mistakes: [
        'Leaning far away sideways to manufacture fake range.',
        'Pulling the elbow behind the back instead of beside the ribs.',
        'Twisting the torso hard on every repetition.',
      ],
    },

    'assisted-pull-up-machine': {
      exerciseId: 'assisted-pull-up-machine',
      archetype: 'vertical_pull',
      params: {
        implement: 'machine',
        stance: 'kneeling',
        grip: 'pronated',
        variant: 'assisted',
      },
      dominantView: 'back',
      tempo: '2-3s lower · 1s pause · 1s pull',
      breathing: 'Inhale at bottom stretch; exhale smoothly as chin clears handles.',
      setup: [
        'Select counterweight assistance; more weight on the pin gives more help.',
        'Step onto the platform, grip wide overhand handles, then kneel on the pad.',
        'Keep torso upright and core tight so your hips stay under the bar.',
      ],
      execution: [
        'Initiate by pulling shoulder blades down, then drive elbows to your sides.',
        'Rise smoothly until chin clears handle height with chest proud.',
        'Lower slowly all the way to straight arms before beginning the next rep.',
      ],
      cues: [
        'Chest leads upward',
        'Full bottom extension',
        'Smooth controlled descent',
      ],
      mistakes: [
        'Pushing off the knee pad violently with hip extension.',
        'Stopping half-way down before lats reach full stretch.',
        'Stepping off while the counterweight pad is still loaded low.',
      ],
    },

    'assisted-chin-up-machine': {
      exerciseId: 'assisted-chin-up-machine',
      archetype: 'vertical_pull',
      params: {
        implement: 'machine',
        stance: 'kneeling',
        grip: 'supinated',
        variant: 'assisted',
      },
      dominantView: 'back',
      tempo: '2-3s lower · 1s squeeze · 1s pull',
      breathing: 'Inhale in bottom hang; exhale as collarbone rises to bar level.',
      setup: [
        'Pin the desired assistance weight and grasp the inside palms-up handles.',
        'Kneel cleanly on the support pad with hips aligned beneath shoulders.',
        'Start from full arm extension with shoulders packed away from ears.',
      ],
      execution: [
        'Drive elbows down in front of your ribs to lift your chest toward the handles.',
        'Hold briefly at the top with chin above bar line and biceps engaged.',
        'Lower smoothly for two to three seconds into a full overhead stretch.',
      ],
      cues: [
        'Elbows track straight down',
        'Pack shoulders away from ears',
        'Control every descent',
      ],
      mistakes: [
        'Letting shoulders roll forward at peak height.',
        'Bouncing knees off the pad for momentum.',
        'Rushing downward so the stack bangs.',
      ],
    },

    'pullover-machine': {
      exerciseId: 'pullover-machine',
      archetype: 'pullover',
      params: { implement: 'machine', stance: 'seated' },
      dominantView: 'back',
      tempo: '3s return · 1s squeeze · 1s sweep',
      breathing: 'Inhale as elbows travel overhead; exhale as pads sweep to torso.',
      setup: [
        'Adjust seat so shoulder joints align precisely with the machine cam axis.',
        'Fasten the lap belt snugly and step on the foot lever to bring pads forward.',
        'Rest backs of upper arms or elbows firmly against the roller pads.',
      ],
      execution: [
        'Drive elbows downward in a wide arc toward your thighs using pure lats.',
        'Squeeze lower lats hard at your waist while keeping hands relaxed on handles.',
        'Guide the pads slowly overhead into as deep a stretch as shoulders allow.',
      ],
      cues: [
        'Drive through the elbows',
        'Hands stay light and loose',
        'Keep lower back braced',
      ],
      mistakes: [
        'Pulling primarily with hands and biceps instead of elbows.',
        'Overarching the lower back during the overhead stretch.',
        'Setting the seat height wrong so shoulders pinch.',
      ],
    },

    'neutral-grip-pull-ups': {
      exerciseId: 'neutral-grip-pull-ups',
      archetype: 'vertical_pull',
      params: { implement: 'bodyweight', stance: 'hanging', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2-3s lower · 1s hold · 1s pull',
      breathing: 'Inhale at dead hang; exhale steadily while pulling chest upward.',
      setup: [
        'Grasp parallel handles shoulder-width apart with palms facing each other.',
        'Hang vertically with arms straight, ribs down, and glutes gently squeezed.',
        'Ensure legs remain still before starting the first repetition.',
      ],
      execution: [
        'Pull shoulder blades down and drive elbows straight into your flanks.',
        'Elevate chest toward handle height while keeping wrists stacked neutral.',
        'Lower smoothly until elbows extend completely on every rep.',
      ],
      cues: [
        'Drive elbows to flanks',
        'Keep wrists stacked straight',
        'Full extension every rep',
      ],
      mistakes: [
        'Kipping knees forward to clear the top of the handles.',
        'Cutting the bottom third short to save energy.',
        'Shrugging shoulders into ears at the top.',
      ],
    },

    'chest-supported-t-bar-row': {
      exerciseId: 'chest-supported-t-bar-row',
      archetype: 'horizontal_row',
      params: {
        implement: 'machine',
        variant: 'chest_supported',
        grip: 'neutral',
      },
      dominantView: 'back',
      tempo: '2s lower · 1s squeeze · 1s row',
      breathing: 'Inhale at bottom stretch; exhale while driving elbows back.',
      setup: [
        'Set the footplate so the top edge of the chest pad sits at mid-sternum.',
        'Plant feet securely and grip either wide pronated or narrow neutral handles.',
        'Unrack the lever cleanly and let shoulder blades protract around the ribcage.',
      ],
      execution: [
        'Row handles up and back while keeping sternum pressed firmly into the pad.',
        'Pause at the top to pinch upper back and lats without jerking the head.',
        'Lower under control to full arm extension without letting weight slam.',
      ],
      cues: [
        'Sternum stays glued down',
        'Reach scapulae forward',
        'Squeeze upper back hard',
      ],
      mistakes: [
        'Lifting chest off the pad to heave extra weight.',
        'Setting feet too low so lower chest hangs off the pad.',
        'Cutting the bottom scapular protraction short.',
      ],
    },

    'chest-supported-dumbbell-row': {
      exerciseId: 'chest-supported-dumbbell-row',
      archetype: 'horizontal_row',
      params: {
        implement: 'dumbbell',
        variant: 'chest_supported',
        benchAngleDeg: 30,
        grip: 'neutral',
      },
      dominantView: 'back',
      tempo: '2s lower · 1s squeeze · 1s row',
      breathing: 'Inhale at arm hang; exhale as dumbbells sweep toward hips.',
      setup: [
        'Set an incline bench to 30-45 degrees and lie prone with chest high on pad.',
        'Plant toes or feet solidly on the floor behind you for lower-body stability.',
        'Let dumbbells hang vertically under your shoulders with neutral palms.',
      ],
      execution: [
        'Sweep elbows back toward your hips while keeping ribs anchored to the pad.',
        'Hold peak mid-back squeeze for one beat without shrugging traps.',
        'Lower dumbbells smoothly until shoulder blades separate cleanly at the bottom.',
      ],
      cues: [
        'Sweep toward the hips',
        'Keep chest on bench',
        'Let shoulders protract down',
      ],
      mistakes: [
        'Peeling the chest off the bench to swing dumbbells higher.',
        'Shrugging dumbbells straight upward toward ears.',
        'Using momentum at the bottom of the hang.',
      ],
    },

    'pendlay-row': {
      exerciseId: 'pendlay-row',
      archetype: 'horizontal_row',
      params: { implement: 'barbell', variant: 'pendlay', grip: 'pronated' },
      dominantView: 'back',
      tempo: 'Controlled lower · dead stop · explosive row',
      breathing: 'Brace and inhale over the floor; exhale sharply on the explosive pull.',
      setup: [
        'Set barbell on the floor over midfoot with 20-kg plates for standard height.',
        'Hinge hips back until torso is nearly parallel to the floor with flat back.',
        'Take an overhand grip slightly wider than shoulders and pull slack out.',
      ],
      execution: [
        'Row explosively from a dead stop straight into your lower chest or upper abs.',
        'Keep torso angle horizontal without rising up to meet the bar.',
        'Return the bar briskly under control to a full dead-stop reset on the floor.',
      ],
      cues: [
        'Torso stays horizontal',
        'Explode from dead stop',
        'Reset on floor every rep',
      ],
      mistakes: [
        'Turning the set into touch-and-go bounces off the floor.',
        'Standing torso upright to pull the barbell higher.',
        'Rounding the lumbar spine on setup.',
      ],
    },

    'single-arm-cable-row': {
      exerciseId: 'single-arm-cable-row',
      archetype: 'horizontal_row',
      params: {
        implement: 'cable',
        stance: 'seated',
        grip: 'neutral',
        unilateral: true,
      },
      dominantView: 'back',
      tempo: '2s reach · 1s squeeze · 1s row',
      breathing: 'Inhale on forward reach; exhale as elbow drives past torso.',
      setup: [
        'Attach a single handle at mid-rib height and sit or take a split stance.',
        'Square hips and shoulders toward the pulley with torso tall and core braced.',
        'Allow the working shoulder blade to glide forward into a controlled stretch.',
      ],
      execution: [
        'Row the handle back toward your hip pocket while rotating palm to neutral.',
        'Hold peak contraction tight to your side without twisting the ribcage.',
        'Extend arm smoothly forward along the cable line to open the lat.',
      ],
      cues: [
        'Square torso, anti-rotate',
        'Drive elbow to hip',
        'Control forward protraction',
      ],
      mistakes: [
        'Twisting shoulders sharply backward to fake extra range.',
        'Hunching the working shoulder up toward the ear.',
        'Snapping the torso backward on heavy pulls.',
      ],
    },

    'low-row-machine': {
      exerciseId: 'low-row-machine',
      archetype: 'horizontal_row',
      params: {
        implement: 'machine',
        variant: 'low_row',
        stance: 'seated',
        grip: 'neutral',
      },
      dominantView: 'back',
      tempo: '2s return · 1s squeeze · 1s row',
      breathing: 'Inhale at full forward reach; exhale while pulling elbows low.',
      setup: [
        'Adjust seat height so handles track naturally toward your lower ribs and waist.',
        'Plant feet solidly and brace chest lightly against the pad if equipped.',
        'Grasp handles with palms neutral and let lats lengthen upward.',
      ],
      execution: [
        'Pull handles down and back toward your hip line while keeping elbows close.',
        'Squeeze lower lats and mid-back for one full second at the rear.',
        'Return handles smoothly forward along the arc without losing upper-back tension.',
      ],
      cues: [
        'Elbows sweep low to waist',
        'Keep shoulders depressed',
        'Full forward lat stretch',
      ],
      mistakes: [
        'Setting the seat too high, turning the pull into an upper-trap shrug.',
        'Leaning far back away from the support pad.',
        'Letting the lever arms drop abruptly.',
      ],
    },

    'high-row-machine': {
      exerciseId: 'high-row-machine',
      archetype: 'horizontal_row',
      params: {
        implement: 'machine',
        variant: 'high_row',
        stance: 'seated',
        grip: 'pronated',
      },
      dominantView: 'back',
      tempo: '2s raise · 1s squeeze · 1s pull',
      breathing: 'Inhale on upward stretch; exhale as elbows drive down and back.',
      setup: [
        'Lock knees under the thigh pad or press chest firmly against the front support.',
        'Reach up to grasp the high-angled handles with palms facing down or neutral.',
        'Allow shoulder blades to elevate and glide slightly forward at the top.',
      ],
      execution: [
        'Pull handles diagonally down and back toward your upper chest and shoulders.',
        'Pinch rhomboids, rear delts, and lats together at peak contraction.',
        'Extend arms slowly back up along the diagonal rail into a deep stretch.',
      ],
      cues: [
        'Pull diagonally to chest',
        'Squeeze mid-back together',
        'Own the high stretch',
      ],
      mistakes: [
        'Shrugging shoulders up while pulling handles downward.',
        'Pulling torso backward off the pad.',
        'Stopping arms half-bent before full upward stretch.',
      ],
    },

    'inverted-row': {
      exerciseId: 'inverted-row',
      archetype: 'horizontal_row',
      params: { implement: 'bodyweight', variant: 'inverted', grip: 'pronated' },
      dominantView: 'back',
      tempo: '2s lower · 1s pause · 1s pull',
      breathing: 'Inhale at bottom hang; exhale cleanly as chest meets the bar.',
      setup: [
        'Set a rack bar at waist to chest height and grip slightly wider than shoulders.',
        'Walk feet forward until body forms a rigid straight plank beneath the bar.',
        'Squeeze glutes and abs so hips never sag downward toward the floor.',
      ],
      execution: [
        'Pull your chest smoothly up to touch the bar while driving elbows back.',
        'Pinch shoulder blades together for one count at the top.',
        'Lower under control to full elbow extension while holding the plank line.',
      ],
      cues: [
        'Hold a rigid plank line',
        'Chest touches the bar',
        'Squeeze glutes throughout',
      ],
      mistakes: [
        'Dropping hips toward the floor as the upper back fatigues.',
        'Thrusting pelvis upward to cheat chest height.',
        'Flaring elbows 90 degrees with shrugged shoulders.',
      ],
    },

    'back-extension': {
      exerciseId: 'back-extension',
      archetype: 'back_extension_hinge',
      params: { implement: 'bodyweight', variant: 'hyperextension' },
      dominantView: 'back',
      tempo: '2-3s lower · 1s hold · 1s extend',
      breathing: 'Inhale as torso hinges down; exhale as glutes extend hips to neutral.',
      setup: [
        'Set the 45-degree thigh pad just below your hip crease so pelvis rotates freely.',
        'Anchor heels firmly under the rear rollers with toes pointed slightly out.',
        'Cross arms over chest or hold a plate tight to your sternum.',
      ],
      execution: [
        'Hinge downward from the hips with a flat back until hamstrings feel taut.',
        'Drive hips into the pad by squeezing glutes and erectors back to a straight line.',
        'Stop at neutral body alignment without hyperextending the lumbar spine upward.',
      ],
      cues: [
        'Pad below hip crease',
        'Hinge hips, not spine',
        'Stop at straight line',
      ],
      mistakes: [
        'Setting the pad too high across the stomach, blocking hip hinge.',
        'Arching backward violently past a straight torso line.',
        'Rounding lower back rapidly at the bottom.',
      ],
    },

    'back-extension-machine': {
      exerciseId: 'back-extension-machine',
      archetype: 'back_extension_hinge',
      params: { implement: 'machine', variant: 'machine', stance: 'seated' },
      dominantView: 'back',
      tempo: '2-3s forward · 1s hold · 1s extend',
      breathing: 'Inhale leaning forward; exhale while pressing back into the roller.',
      setup: [
        'Sit deep into the seat with hips belted or wedged tightly against the back stop.',
        'Adjust the rear roller pad across your upper shoulder blades.',
        'Align your lower-lumbar pivot point with the machine cam axis.',
      ],
      execution: [
        'Flex torso forward smoothly toward knees under controlled stack resistance.',
        'Extend spine and hips steadily backward until torso reaches upright neutral.',
        'Pause one beat against peak tension before returning forward.',
      ],
      cues: [
        'Hips stay anchored back',
        'Smooth upright stop',
        'Control the forward return',
      ],
      mistakes: [
        'Snapping backward past upright into lumbar hyperextension.',
        'Letting hips slide forward on the seat.',
        'Jerking weight with legs instead of spinal erectors.',
      ],
    },

    'reverse-hyperextension': {
      exerciseId: 'reverse-hyperextension',
      archetype: 'back_extension_hinge',
      params: {
        implement: 'machine',
        variant: 'reverse_hyper',
        stance: 'prone',
      },
      dominantView: 'back',
      tempo: '2s lower · 1s squeeze · 1s swing',
      breathing: 'Inhale as legs swing beneath the table; exhale driving heels up.',
      setup: [
        'Lie face-down across the table so your hip crease clears the rear pad edge.',
        'Grasp the front handles firmly to lock your upper torso motionless.',
        'Hook ankles securely into the strap with knees mostly straight.',
      ],
      execution: [
        'Contract glutes and lower back to swing legs upward until body forms a line.',
        'Hold peak hip extension briefly without throwing heels wildly skyward.',
        'Lower legs under control beneath the bench while keeping upper torso pinned.',
      ],
      cues: [
        'Pelvis hinges off pad edge',
        'Squeeze glutes to lift',
        'Control the bottom swing',
      ],
      mistakes: [
        'Swinging pendulum weights recklessly and slamming lower back.',
        'Bending knees sharply to curl the strap upward.',
        'Lifting chest off the table at the top.',
      ],
    },

    'cable-rear-delt-fly': {
      exerciseId: 'cable-rear-delt-fly',
      archetype: 'rear_delt_isolation',
      params: { implement: 'cable', cableOrigin: 'mid', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2s cross · 1s squeeze · 1s sweep',
      breathing: 'Inhale with arms crossed ahead; exhale sweeping cables wide.',
      setup: [
        'Set twin pulleys at shoulder height and stand centered without attachments.',
        'Cross arms to grab the left cable in your right hand and vice versa.',
        'Step back smoothly with soft elbows and shoulders packed low.',
      ],
      execution: [
        'Sweep both arms outward and slightly down in a wide arc until in line with torso.',
        'Hold peak rear-delt contraction for one count without bending elbows further.',
        'Control cables back across your chest until arms cross under light tension.',
      ],
      cues: [
        'Grab opposite cable balls',
        'Sweep wide at shoulder line',
        'Keep elbows soft and fixed',
      ],
      mistakes: [
        'Bending elbows deeply into a double-cable row.',
        'Shrugging traps upward as hands sweep outward.',
        'Leaning torso far backward to finish the rep.',
      ],
    },

    'machine-shrug': {
      exerciseId: 'machine-shrug',
      archetype: 'shrug_and_carry',
      params: { implement: 'machine', variant: 'shrug', grip: 'neutral' },
      dominantView: 'back',
      tempo: '2s lower · 1-2s hold · 1s shrug',
      breathing: 'Inhale at bottom stretch; exhale while elevating shoulders straight up.',
      setup: [
        'Stand or sit centered inside the shrug machine with handles aligned at thighs.',
        'Grasp handles with neutral palms and keep arms straight like rigid hooks.',
        'Stack head tall over ribcage and brace core before unweighting the stops.',
      ],
      execution: [
        'Drive shoulders straight up toward your ears without bending elbows.',
        'Hold the peak upper-trap contraction cleanly for one to two seconds.',
        'Lower slowly into a deep downward scapular stretch before the next rep.',
      ],
      cues: [
        'Elevate straight toward ears',
        'Arms stay straight hooks',
        'Pause at peak elevation',
      ],
      mistakes: [
        'Bending elbows to row the machine handles upward.',
        'Pushing head forward to shorten the top distance.',
        'Letting plates drop abruptly between repetitions.',
      ],
    },

    'cable-shrug': {
      exerciseId: 'cable-shrug',
      archetype: 'shrug_and_carry',
      params: {
        implement: 'cable',
        variant: 'shrug',
        cableOrigin: 'low',
        grip: 'pronated',
      },
      dominantView: 'back',
      tempo: '2s lower · 1-2s hold · 1s shrug',
      breathing: 'Inhale at extended trap stretch; exhale as shoulders rise up and back.',
      setup: [
        'Attach a straight bar to a low pulley and stand one half-step back.',
        'Grip overhand just outside hips so cable angle pulls slightly forward.',
        'Brace abs and glutes with chest tall and arms fully straight.',
      ],
      execution: [
        'Shrug shoulders upward and slightly back against the diagonal cable pull.',
        'Hold peak upper-trap squeeze for one to two counts at the top.',
        'Lower smoothly until shoulder blades glide forward and downward.',
      ],
      cues: [
        'Pull up and slightly back',
        'Resist forward cable tug',
        'Hold peak trap squeeze',
      ],
      mistakes: [
        'Standing directly over the pulley where plates bottom out.',
        'Flexing elbows to pull the bar toward the navel.',
        'Leaning backward excessively to heave the stack.',
      ],
    },

    'barbell-bicep-curl': {
      exerciseId: 'barbell-bicep-curl',
      archetype: 'elbow_curl',
      params: { implement: 'barbell', grip: 'supinated' },
      dominantView: 'front',
      tempo: '2-3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale at bottom hang; exhale as bar curls toward upper chest.',
      setup: [
        'Hold a straight barbell shoulder-width with palms facing forward and wrists flat.',
        'Stand tall with feet hip-width, glutes braced, and elbows tucked beside ribs.',
        'Keep chest open and shoulders back so front delts stay quiet.',
      ],
      execution: [
        'Curl the bar in a clean arc toward shoulders without swinging hips forward.',
        'Squeeze biceps hard at the top while keeping elbows anchored beneath shoulders.',
        'Lower slowly for two to three seconds to full elbow extension.',
      ],
      cues: [
        'Glutes tight, torso still',
        'Keep wrists flat and neutral',
        'Elbows stay beside ribs',
      ],
      mistakes: [
        'Using lower-back momentum to swing the barbell up.',
        'Cocking wrists back at peak contraction.',
        'Dropping elbows behind torso and cutting bottom range.',
      ],
    },

    'ez-bar-curl': {
      exerciseId: 'ez-bar-curl',
      archetype: 'elbow_curl',
      params: { implement: 'ez_bar', grip: 'supinated' },
      dominantView: 'front',
      tempo: '2-3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale at full extension; exhale while curling through midrange.',
      setup: [
        'Grip the angled inner or outer curves of the EZ-bar to match wrist comfort.',
        'Stand upright with core braced and elbows pinned lightly to your sides.',
        'Hold shoulders down and back away from your ears before lifting.',
      ],
      execution: [
        'Flex elbows to arc the EZ-bar smoothly toward upper-chest height.',
        'Pause briefly at peak tension without letting elbows drift high forward.',
        'Lower under steady control until arms straighten completely.',
      ],
      cues: [
        'Use natural angled grip',
        'Pin elbows by your ribs',
        'Control the full lowering',
      ],
      mistakes: [
        'Heaving the torso backward on the final reps.',
        'Turning wrists inward or outward against the bar cam.',
        'Stopping short of full bottom arm extension.',
      ],
    },

    'dumbbell-preacher-curl': {
      exerciseId: 'dumbbell-preacher-curl',
      archetype: 'elbow_curl',
      params: {
        implement: 'dumbbell',
        variant: 'preacher',
        grip: 'supinated',
        unilateral: true,
      },
      dominantView: 'front',
      tempo: '3s lower · 1s pause · 1s curl',
      breathing: 'Inhale lowering down the pad; exhale curling toward your shoulder.',
      setup: [
        'Tuck one armpit snugly over the top of a preacher pad, torso angled square.',
        'Press the back of your working upper arm flat against the padded incline.',
        'Hold the dumbbell palm-up with wrist aligned straight over the forearm.',
      ],
      execution: [
        'Curl the dumbbell smoothly upward along the pad until forearm nears vertical.',
        'Squeeze biceps cleanly before gravity disappears at the vertical top.',
        'Lower slowly for three seconds to near-full extension without hyperextending.',
      ],
      cues: [
        'Back of arm stays glued',
        'Stop before vertical rest',
        'Slow three-second lower',
      ],
      mistakes: [
        'Twisting shoulders off the pad to help lift the weight.',
        'Snapping the elbow violently into bottom lockout.',
        'Curling wrist inward at peak flexion.',
      ],
    },

    'concentration-curl': {
      exerciseId: 'concentration-curl',
      archetype: 'elbow_curl',
      params: {
        implement: 'dumbbell',
        variant: 'concentration',
        stance: 'seated',
        grip: 'supinated',
        unilateral: true,
      },
      dominantView: 'front',
      tempo: '2-3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale at full hang; exhale while supinating pinky toward shoulder.',
      setup: [
        'Sit on a bench edge with legs spread wide and feet planted firmly.',
        'Brace the back of your working upper arm against your inner thigh.',
        'Let the dumbbell hang vertically with palm facing forward.',
      ],
      execution: [
        'Curl the weight upward toward your shoulder while rotating pinky higher.',
        'Hold a hard peak biceps contraction with elbow pinned against your thigh.',
        'Lower slowly until the arm straightens completely without dropping shoulder.',
      ],
      cues: [
        'Pin tricep to inner thigh',
        'Twist pinky to shoulder',
        'Zero shoulder movement',
      ],
      mistakes: [
        'Prying the elbow away from the thigh to swing heavier weight.',
        'Using the opposite leg or torso lean for momentum.',
        'Cutting the bottom arm extension short.',
      ],
    },

    'bayesian-cable-curl': {
      exerciseId: 'bayesian-cable-curl',
      archetype: 'elbow_curl',
      params: {
        implement: 'cable',
        variant: 'bayesian',
        cableOrigin: 'low',
        grip: 'supinated',
        unilateral: true,
      },
      dominantView: 'front',
      tempo: '3s lower · 1s stretch · 1s curl',
      breathing: 'Inhale as arm extends behind hip; exhale curling forward and up.',
      setup: [
        'Set a single D-handle at ankle or low-thigh height and face away from stack.',
        'Step forward in a split stance until your working arm trails behind your hip.',
        'Keep chest upright and shoulder packed down so bicep long head stretches.',
      ],
      execution: [
        'Keep elbow locked slightly behind your torso as you curl hand toward shoulder.',
        'Hold peak contraction smoothly without letting the elbow swing far forward.',
        'Lower for three seconds back behind your hip into maximum loaded stretch.',
      ],
      cues: [
        'Keep elbow behind torso',
        'Face away from pulley',
        'Pause in rear stretch',
      ],
      mistakes: [
        'Dragging the elbow forward in front of the ribs on every rep.',
        'Twisting torso toward the cable stack.',
        'Letting the shoulder roll forward at the bottom.',
      ],
    },

    'machine-bicep-curl': {
      exerciseId: 'machine-bicep-curl',
      archetype: 'elbow_curl',
      params: { implement: 'machine', stance: 'seated', grip: 'supinated' },
      dominantView: 'front',
      tempo: '2-3s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale on descent; exhale smoothly through peak contraction.',
      setup: [
        'Adjust seat height so elbows match the machine cam pivot cleanly.',
        'Rest back of upper arms firmly on the pad with chest upright.',
        'Grasp handles with palms up and wrists completely neutral.',
      ],
      execution: [
        'Curl handles smoothly toward shoulders while keeping triceps pressed into pad.',
        'Squeeze biceps for one full count at peak flexion without lifting elbows.',
        'Lower slowly to near-full extension while keeping weight plates hovered.',
      ],
      cues: [
        'Match elbow to cam pivot',
        'Press upper arms down',
        'Hover stack between reps',
      ],
      mistakes: [
        'Slouching forward or lifting off the seat to lift heavy weight.',
        'Flexing wrists backward at peak curl.',
        'Letting plates slam down on each rep.',
      ],
    },

    'reverse-barbell-curl': {
      exerciseId: 'reverse-barbell-curl',
      archetype: 'elbow_curl',
      params: { implement: 'barbell', variant: 'reverse', grip: 'pronated' },
      dominantView: 'front',
      tempo: '2-3s lower · 1s pause · 1s curl',
      breathing: 'Inhale at bottom hang; exhale as knuckles lift toward chest.',
      setup: [
        'Stand tall holding a barbell shoulder-width with a palms-down pronated grip.',
        'Wrap thumbs over the bar or use a secure full grip with wrists flat.',
        'Tuck elbows lightly at your sides and brace abs and glutes.',
      ],
      execution: [
        'Curl the bar smoothly upward with knuckles facing forward and upward.',
        'Hold briefly at shoulder level to challenge brachioradialis and extensors.',
        'Lower slowly along your thighs to full elbow extension.',
      ],
      cues: [
        'Knuckles stay facing up',
        'Keep wrists stiff and flat',
        'Elbows pinned to sides',
      ],
      mistakes: [
        'Dropping wrists into flexion so forearms sag under load.',
        'Flaring elbows far outward as the bar rises.',
        'Swinging the hips forward to start the lift.',
      ],
    },

    'dumbbell-wrist-curl': {
      exerciseId: 'dumbbell-wrist-curl',
      archetype: 'wrist_isolation',
      params: { implement: 'dumbbell', stance: 'seated', grip: 'supinated' },
      dominantView: 'front',
      tempo: '2s lower · 1s squeeze · 1s curl',
      breathing: 'Inhale as fingers open slightly; exhale flexing wrist upward.',
      setup: [
        'Kneel or sit beside a flat bench and rest forearms flat, palms facing up.',
        'Slide wrists just past the bench edge so hands pivot freely downward.',
        'Hold light dumbbells with knees or free hand steadying forearms.',
      ],
      execution: [
        'Let dumbbells roll smoothly down toward fingertips at the bottom stretch.',
        'Close fingers and curl wrists straight upward toward forearms.',
        'Hold peak forearm flexor squeeze for one count before lowering slowly.',
      ],
      cues: [
        'Forearms glued to bench',
        'Full wrist extension down',
        'Roll fingers, then curl',
      ],
      mistakes: [
        'Lifting forearms off the bench to involve biceps.',
        'Rushing rapid half-reps without full bottom wrist stretch.',
        'Using weight too heavy to finish full flexion.',
      ],
    },

    'reverse-wrist-curl': {
      exerciseId: 'reverse-wrist-curl',
      archetype: 'wrist_isolation',
      params: { implement: 'dumbbell', stance: 'seated', grip: 'pronated' },
      dominantView: 'front',
      tempo: '2s lower · 1s pause · 1s extend',
      breathing: 'Inhale lowering knuckles down; exhale lifting knuckles toward ceiling.',
      setup: [
        'Rest forearms flat across a bench or your thighs with palms facing down.',
        'Position wrists just past the edge so hands hang freely into flexion.',
        'Hold light dumbbells firmly with thumbs wrapped around the handles.',
      ],
      execution: [
        'Extend wrists smoothly to lift the backs of your hands toward the ceiling.',
        'Pause briefly at top extension while keeping forearms pinned flat.',
        'Lower knuckles slowly down into a gentle extensor stretch.',
      ],
      cues: [
        'Knuckles lift to ceiling',
        'Keep forearms anchored down',
        'Use light controlled load',
      ],
      mistakes: [
        'Lifting elbows or forearms off the bench.',
        'Opening fingers and dropping dumbbell grip at the bottom.',
        'Loading heavy weights that force jerky momentum.',
      ],
    },

    'farmers-walk': {
      exerciseId: 'farmers-walk',
      archetype: 'shrug_and_carry',
      params: { implement: 'dumbbell', variant: 'carry', grip: 'neutral' },
      dominantView: 'front',
      tempo: 'Steady brisk stride · braced posture',
      breathing: 'Breathe shallowly behind a tight abdominal brace while walking.',
      setup: [
        'Squat down cleanly between two heavy dumbbells with a flat, neutral spine.',
        'Grip handle centers firmly, drive through legs to stand tall, and pack shoulders.',
        'Keep chest proud, chin tucked, and dumbbells slightly clear of outer thighs.',
      ],
      execution: [
        'Walk forward with crisp, controlled steps along a straight line.',
        'Resist side-to-side hip sway and keep traps depressed against downward pull.',
        'Finish the distance under control, then hinge and squat weights down safely.',
      ],
      cues: [
        'Stand tall, pack shoulders',
        'Short crisp level steps',
        'Crush handles throughout',
      ],
      mistakes: [
        'Hunching shoulders forward or rounding the upper back.',
        'Waddling side-to-side with an unbraced core.',
        'Dropping weights abruptly onto ankles or toes.',
      ],
    },
  });

import type { ExerciseFormGuide } from '../types';

export const PUSH_FORM_CATALOG: Readonly<Record<string, ExerciseFormGuide>> =
  Object.freeze({
    'bench-press': {
      exerciseId: 'bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 0, implement: 'barbell', grip: 'pronated' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale and brace at the top; exhale through the sticking point.',
      setup: [
        'Set eyes under the bar with shoulder blades retracted and depressed into the bench.',
        'Grip slightly wider than shoulder width with wrists stacked vertically over forearms.',
        'Plant feet flat and drive knees out to lock a stable lower-body arch.',
      ],
      execution: [
        'Unrack over the shoulders, set your brace, and lower the bar along a slight arc to the lower chest.',
        'Touch the sternum lightly with elbows tucked roughly 45 degrees from the torso, without bouncing.',
        'Press up and slightly back toward the rack until elbows lock out cleanly over the shoulders.',
      ],
      cues: [
        'Bend the bar in half',
        'Leg drive into the floor',
        'Press up and back',
      ],
      mistakes: [
        'Flaring elbows to 90 degrees and overloading the front shoulder capsule.',
        'Bouncing the bar off the chest or lifting glutes off the pad.',
        'Pressing straight up over the neck instead of arcing back over shoulders.',
      ],
    },

    'overhead-press': {
      exerciseId: 'overhead-press',
      archetype: 'vertical_press',
      params: { implement: 'barbell', stance: 'standard' },
      dominantView: 'front',
      tempo: '2s down · 0s pause · 1s press',
      breathing: 'Deep belly brace before pressing; exhale past the forehead or at lockout.',
      setup: [
        'Grip just outside shoulder width with wrists straight and bar resting on front delts.',
        'Stand hip-width apart and squeeze glutes, quads, and abs to prevent lumbar hyperextension.',
        'Position elbows slightly ahead of the bar so forearms remain vertical from the side.',
      ],
      execution: [
        'Tuck your chin slightly back and drive the bar straight up past your nose.',
        'Once the bar clears your forehead, push your head forward through the window.',
        'Lower under control back to the upper chest while keeping ribs stacked over pelvis.',
      ],
      cues: [
        'Squeeze glutes and ribs down',
        'Chin back, bar straight up',
        'Head through at lockout',
      ],
      mistakes: [
        'Overarching the lower back to turn the lift into a standing incline press.',
        'Pressing the bar forward around the face instead of keeping a vertical bar path.',
        'Letting wrists cock backward under load instead of stacking over forearms.',
      ],
    },

    'incline-bench-press': {
      exerciseId: 'incline-bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 30, implement: 'barbell', grip: 'pronated' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale before descending; exhale steadily as you drive past mid-range.',
      setup: [
        'Set the bench to 30 degrees to bias clavicular upper chest over front delts.',
        'Retract shoulder blades into the backrest and plant feet firmly on the floor.',
        'Take a pronated grip just outside shoulder width with stacked, neutral wrists.',
      ],
      execution: [
        'Lower the bar under control to the upper sternum just below the collarbone.',
        'Keep elbows angled roughly 45 degrees forward and forearms vertical at the bottom.',
        'Drive the bar straight up over the shoulder joint without letting shoulders roll forward.',
      ],
      cues: [
        'Touch high on upper chest',
        'Keep shoulders pinned back',
        'Forearms vertical at bottom',
      ],
      mistakes: [
        'Setting the bench too steep (45+ degrees) and shifting work onto front delts.',
        'Lowering the bar too low toward the mid-chest like a flat bench press.',
        'Shrugging the shoulders up toward the ears during the press.',
      ],
    },

    'dumbbell-bench-press': {
      exerciseId: 'dumbbell-bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 0, implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '2-3s down · 1s stretch · 1s press',
      breathing: 'Inhale on the descent; exhale forcefully while driving dumbbells up.',
      setup: [
        'Kick dumbbells to the shoulders as you lie back, keeping blades pinched together.',
        'Set feet flat on the floor with a natural, braced arch through the upper back.',
        'Angle dumbbells slightly inward around 30 degrees rather than completely flat.',
      ],
      execution: [
        'Lower the dumbbells outside the chest until you feel a deep pectoral stretch.',
        'Keep wrists stacked over elbows so forearms stay perpendicular to the floor.',
        'Press up in a gentle inward arc without clanking the bells together at lockout.',
      ],
      cues: [
        'Elbows at 45-degree tuck',
        'Deep stretch at bottom',
        'Arc dumbbells inward gently',
      ],
      mistakes: [
        'Cutting range of motion short or bouncing out of the bottom stretch.',
        'Letting elbows drift wide or dumbbells wobble out past forearm alignment.',
        'Clashing the dumbbells together at the top and losing pec tension.',
      ],
    },

    'dumbbell-shoulder-press': {
      exerciseId: 'dumbbell-shoulder-press',
      archetype: 'vertical_press',
      params: { implement: 'dumbbell', stance: 'seated', benchAngleDeg: 75 },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale while lowering to ear height; exhale as you press overhead.',
      setup: [
        'Set bench backrest to 75-85 degrees and press lower back and upper torso gently into pad.',
        'Hoist dumbbells to shoulder level with elbows angled 20-30 degrees forward (scapular plane).',
        'Plant feet wide and brace abs so ribs do not flare upward.',
      ],
      execution: [
        'Press the dumbbells overhead in a slight inward arc without locking joints harshly.',
        'Pause briefly near the top while keeping shoulders down away from the ears.',
        'Lower slowly until the heads of the dumbbells reach ear or upper-delt height.',
      ],
      cues: [
        'Elbows slightly in front',
        'Press in scapular plane',
        'Keep ribs tucked down',
      ],
      mistakes: [
        'Flaring elbows straight out to the sides in line with the torso.',
        'Arching the lower back away from the backrest to heave heavy bells.',
        'Stopping halfway down instead of reaching full ear-level shoulder stretch.',
      ],
    },

    'lateral-raise': {
      exerciseId: 'lateral-raise',
      archetype: 'shoulder_raise_upright',
      params: { variant: 'lateral', implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '2s up · 1s hold · 2-3s down',
      breathing: 'Exhale smoothly as arms rise; inhale during the controlled lower.',
      setup: [
        'Stand tall holding dumbbells slightly in front of the thighs with a soft elbow bend.',
        'Depress shoulder blades down and lean the torso forward 5-10 degrees.',
        'Brace your core so hips stay quiet throughout the set.',
      ],
      execution: [
        'Sweep dumbbells out and slightly forward along the scapular plane toward the walls.',
        'Stop at shoulder height with elbows leading slightly higher than wrists.',
        'Lower slowly against gravity, maintaining side-delt tension before touching the thighs.',
      ],
      cues: [
        'Push weights to the walls',
        'Lead with the elbows',
        'Keep traps relaxed down',
      ],
      mistakes: [
        'Swinging the hips and lower back to fling oversized dumbbells upward.',
        'Shrugging upper traps before the delts initiate abduction.',
        'Rotating thumbs sharply downward at the top and irritating the shoulder.',
      ],
    },

    'cable-lateral-raise': {
      exerciseId: 'cable-lateral-raise',
      archetype: 'shoulder_raise_upright',
      params: {
        variant: 'lateral',
        implement: 'cable',
        cableOrigin: 'low',
        unilateral: true,
      },
      dominantView: 'front',
      tempo: '2s up · 1s hold · 2-3s down',
      breathing: 'Exhale on the sweep upward; inhale as the cable pulls back across.',
      setup: [
        'Set the pulley at wrist or hip height and stand sideways with the working arm away from stack.',
        'Hold the upright post with your free hand and lean slightly away for stability.',
        'Start with the working hand resting lightly in front of the opposite thigh under tension.',
      ],
      execution: [
        'Abduct the working arm out in the scapular plane until the arm reaches parallel.',
        'Keep a fixed soft elbow bend and avoid shrugging the working shoulder.',
        'Control the eccentric back across your front until you feel a crisp side-delt stretch.',
      ],
      cues: [
        'Constant tension at bottom',
        'Sweep out toward the wall',
        'Hold steady on upright',
      ],
      mistakes: [
        'Letting the weight stack slam between reps and losing bottom-range tension.',
        'Twisting the torso open or hiking the shoulder blade toward the ear.',
        'Bending and straightening the elbow like a row instead of keeping a fixed arc.',
      ],
    },

    'cable-chest-fly': {
      exerciseId: 'cable-chest-fly',
      archetype: 'chest_fly',
      params: { implement: 'cable', cableOrigin: 'mid' },
      dominantView: 'front',
      tempo: '2-3s open · 1s squeeze · 1-2s close',
      breathing: 'Inhale as arms open wide; exhale as hands converge in front of chest.',
      setup: [
        'Set both pulleys at mid-chest height and step forward into a staggered, stable split stance.',
        'Pin shoulder blades down and back with a proud chest and soft 15-degree elbow bend.',
        'Start with handles drawn just outside shoulder width so cables already carry tension.',
      ],
      execution: [
        'Sweep both arms inward in a wide hugging arc until hands meet in front of the sternum.',
        'Squeeze the mid-chest hard for a full second without letting shoulders roll forward.',
        'Resist the cables slowly back out until elbows align slightly behind the torso.',
      ],
      cues: [
        'Hug a wide barrel',
        'Keep elbows softly locked',
        'Lead with inner elbows',
      ],
      mistakes: [
        'Turning the fly into a press by bending and extending the elbows.',
        'Over-stretching shoulders past comfortable range and rounding forward.',
        'Leaning excessively far forward so body weight replaces chest tension.',
      ],
    },

    'chest-press-machine': {
      exerciseId: 'chest-press-machine',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 0, implement: 'machine' },
      dominantView: 'front',
      tempo: '2-3s back · 1s pause · 1s press',
      breathing: 'Inhale on the return; exhale as you drive the handles forward.',
      setup: [
        'Adjust seat height so handles align horizontally with your mid-to-lower sternum.',
        'Plant feet flat, press upper back into the pad, and retract shoulder blades.',
        'Grip the handles neutrally or pronated with wrists aligned straight behind forearms.',
      ],
      execution: [
        'Press the handles smoothly forward until arms are just shy of hard elbow lockout.',
        'Keep shoulder blades anchored against the backrest rather than reaching forward.',
        'Lower under control to a deep chest stretch without letting the stack clank.',
      ],
      cues: [
        'Handles at mid-chest height',
        'Keep shoulders on the pad',
        'Smooth controlled eccentric',
      ],
      mistakes: [
        'Setting the seat too low so handles push toward the collarbones and shoulders.',
        'Protracting shoulders off the pad at the end of every rep.',
        'Letting the weight stack crash down between repetitions.',
      ],
    },

    'tricep-pushdown': {
      exerciseId: 'tricep-pushdown',
      archetype: 'tricep_pushdown_kickback',
      params: {
        variant: 'pushdown',
        implement: 'cable',
        cableOrigin: 'high',
        grip: 'pronated',
      },
      dominantView: 'back',
      tempo: '2s up · 1s squeeze · 1s press',
      breathing: 'Exhale while locking elbows downward; inhale as forearms rise cleanly.',
      setup: [
        'Attach a straight or angled bar to a high pulley and take a shoulder-width pronated grip.',
        'Stand close to the stack with a slight 10-degree forward hinge and elbows pinned to ribs.',
        'Brace your core and keep wrists neutral before initiating the first rep.',
      ],
      execution: [
        'Drive the bar straight down by extending only at the elbow until triceps lock out.',
        'Hold the peak contraction briefly at the bottom while keeping shoulders stationary.',
        'Control the bar back up until forearms break parallel, flexing the elbows fully.',
      ],
      cues: [
        'Pin elbows to your ribs',
        'Hinge only at the elbow',
        'Full stretch at the top',
      ],
      mistakes: [
        'Leaning body weight over the bar and pushing down with lats and chest.',
        'Letting elbows drift forward or flare out during the upward return.',
        'Cutting the top half of the rep short and missing full elbow flexion.',
      ],
    },

    'overhead-tricep-ext': {
      exerciseId: 'overhead-tricep-ext',
      archetype: 'tricep_overhead_skull',
      params: {
        variant: 'overhead',
        stance: 'standard',
        implement: 'cable',
        cableOrigin: 'low',
        grip: 'pronated',
      },
      dominantView: 'front',
      tempo: '2-3s down · 1s stretch · 1s extend',
      breathing: 'Inhale into the deep overhead stretch; exhale while extending arms forward.',
      setup: [
        'Set a pulley low with a straight or EZ bar attachment and face away in a split stance.',
        'Raise elbows overhead alongside your temples with torso leaned forward 20 degrees.',
        'Brace your abs tightly so your lower back stays neutral under cable pull.',
      ],
      execution: [
        'Allow the cable to pull forearms deep behind your head for a full long-head stretch.',
        'Keep upper arms locked in place and extend elbows forward and upward to full lockout.',
        'Pause briefly at full extension without letting shoulders shrug toward your ears.',
      ],
      cues: [
        'Upper arms stay anchored',
        'Deep stretch behind head',
        'Brace ribs against arch',
      ],
      mistakes: [
        'Flaring elbows wide or dropping upper arms forward during the press.',
        'Hyperextending the lumbar spine to counterbalance heavy cable weight.',
        'Using short, choppy half-reps that skip the overhead tricep stretch.',
      ],
    },

    'dips': {
      exerciseId: 'dips',
      archetype: 'dip_pattern',
      params: { implement: 'bodyweight', variant: 'tricep' },
      dominantView: 'back',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale while descending; exhale forcefully as you drive back to lockout.',
      setup: [
        'Grip parallel bars with straight arms, depressing shoulders hard away from your ears.',
        'Keep your torso relatively upright to emphasize the triceps over lower chest.',
        'Cross ankles lightly behind you or keep legs straight with glutes and abs braced.',
      ],
      execution: [
        'Lower slowly by bending elbows straight back until upper arms reach at least parallel.',
        'Keep elbows tracking close to your sides and prevent shoulders from rolling forward.',
        'Press straight up through the palms to full elbow lockout without shrugging.',
      ],
      cues: [
        'Stay tall, elbows back',
        'Push bars down into floor',
        'Full lockout without shrug',
      ],
      mistakes: [
        'Letting shoulders roll forward and collapse at the bottom of the dip.',
        'Flaring elbows sharply outward or swinging legs for momentum.',
        'Doing shallow quarter-reps that barely bend the elbows.',
      ],
    },

    'machine-pec-fly': {
      exerciseId: 'machine-pec-fly',
      archetype: 'chest_fly',
      params: { implement: 'machine' },
      dominantView: 'front',
      tempo: '2-3s open · 1s squeeze · 1-2s close',
      breathing: 'Inhale as arms sweep open; exhale while squeezing handles together.',
      setup: [
        'Adjust seat height so handles or arm pads align squarely with your mid-chest.',
        'Set range-of-motion stops so your shoulders open comfortably without anterior strain.',
        'Press shoulder blades flat against the backrest with soft elbows.',
      ],
      execution: [
        'Sweep arms together in a smooth arc until handles touch or nearly meet in front.',
        'Hold the peak chest squeeze for one full second with shoulders pinned down.',
        'Open slowly under control until you feel a full pectoral stretch before the stack rests.',
      ],
      cues: [
        'Elbows high and soft',
        'Keep blades glued to pad',
        'Squeeze biceps across chest',
      ],
      mistakes: [
        'Setting the seat too high or low so delts take over from the pecs.',
        'Pulling shoulders off the backrest to force the handles to touch.',
        'Letting the arms snap backward uncontrollably during the eccentric.',
      ],
    },

    'incline-dumbbell-bench-press': {
      exerciseId: 'incline-dumbbell-bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 30, implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '2-3s down · 1s stretch · 1s press',
      breathing: 'Inhale as dumbbells descend; exhale smoothly as you press overhead.',
      setup: [
        'Adjust bench to 30 degrees and kick dumbbells cleanly onto the upper chest.',
        'Tuck shoulder blades down and back into the pad and plant feet solidly.',
        'Hold dumbbells angled roughly 30 degrees inward with forearms vertical.',
      ],
      execution: [
        'Lower dumbbells slowly alongside the upper chest until you reach a full pec stretch.',
        'Keep elbows tucked roughly 45 degrees from your sides so shoulders stay safe.',
        'Press up and slightly inward over the upper chest, stopping just short of clanking.',
      ],
      cues: [
        '30-degree incline bench',
        'Stretch at upper chest',
        'Vertical forearms throughout',
      ],
      mistakes: [
        'Setting the bench at 45-60 degrees and turning the lift into a shoulder press.',
        'Flaring elbows straight out to the sides at the bottom.',
        'Bouncing out of the bottom or letting dumbbells drift toward the stomach.',
      ],
    },

    'dumbbell-chest-fly': {
      exerciseId: 'dumbbell-chest-fly',
      archetype: 'chest_fly',
      params: { benchAngleDeg: 0, implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '3s open · 1s stretch · 1-2s close',
      breathing: 'Inhale deeply as arms open; exhale as dumbbells arc back overhead.',
      setup: [
        'Lie on a flat bench with shoulder blades pinched back and feet planted firmly.',
        'Start with dumbbells held over mid-chest, palms facing each other, elbows slightly bent.',
        'Lock that slight 15-degree elbow bend in place before opening your arms.',
      ],
      execution: [
        'Lower dumbbells outward in a wide arc until hands reach chest level with a pec stretch.',
        'Avoid dropping elbows far below the bench line where shoulder joints bear the load.',
        'Sweep arms back up along the same arc, stopping when dumbbells hover above shoulders.',
      ],
      cues: [
        'Wide hugging arc',
        'Stop where pecs max stretch',
        'Keep tension before vertical',
      ],
      mistakes: [
        'Bending elbows into a press at the bottom to move heavier dumbbells.',
        'Dropping weights too deep past shoulder mobility and straining the front delt.',
        'Smashing dumbbells together overhead where gravity no longer resists the chest.',
      ],
    },

    'decline-bench-press': {
      exerciseId: 'decline-bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: -15, implement: 'barbell', grip: 'pronated' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale before lowering to lower sternum; exhale through lockout.',
      setup: [
        'Lock ankles securely under the roller pads on a mild 15-degree decline bench.',
        'Pin shoulder blades down and back against the bench before unracking.',
        'Take a pronated grip just outside shoulder width with wrists stacked cleanly.',
      ],
      execution: [
        'Unrack over the lower chest and lower the bar under control to the lower pec line.',
        'Keep elbows tucked roughly 45 degrees and forearms vertical under the bar.',
        'Press straight up over the lower sternum back to full elbow extension.',
      ],
      cues: [
        'Lock ankles in rollers',
        'Touch lower chest line',
        'Keep bar over lower pecs',
      ],
      mistakes: [
        'Touching too high near the throat, creating an awkward neck and shoulder angle.',
        'Unracking without a spotter or safety catches when pressing heavy.',
        'Bouncing the bar off the ribcage to clear the bottom.',
      ],
    },

    'push-ups': {
      exerciseId: 'push-ups',
      archetype: 'push_up',
      params: { implement: 'bodyweight' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale on the descent; exhale cleanly while pushing the floor away.',
      setup: [
        'Place hands slightly wider than shoulder width, fingers spread and gripping the floor.',
        'Squeeze glutes, quads, and abs to hold a rigid straight line from heels to head.',
        'Externally rotate hands slightly so elbow pits point forward.',
      ],
      execution: [
        'Lower chest and hips together as one unit until sternum hovers just above the floor.',
        'Keep elbows angled roughly 45 degrees back rather than flared straight out.',
        'Push the floor away to lockout, finishing with natural shoulder blade protraction.',
      ],
      cues: [
        'Rigid plank head to heel',
        'Elbows track 45 degrees',
        'Chest and hips move together',
      ],
      mistakes: [
        'Letting hips sag into lower-back extension or piking glutes high in the air.',
        'Flaring elbows to 90 degrees in a T-shape position.',
        'Leading with the chin or dropping the head forward to fake depth.',
      ],
    },

    'machine-shoulder-press': {
      exerciseId: 'machine-shoulder-press',
      archetype: 'vertical_press',
      params: { implement: 'machine', stance: 'seated' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale as handles lower to chin level; exhale while pressing overhead.',
      setup: [
        'Adjust seat height so handles start cleanly at upper-shoulder or ear level.',
        'Rest head and upper back lightly on the pad while bracing abs to keep ribs down.',
        'Grip handles neutrally or pronated depending on shoulder comfort, wrists stacked.',
      ],
      execution: [
        'Press smoothly along the machine arc to near lockout without shrugging traps.',
        'Hold briefly at the top while keeping shoulder blades depressed.',
        'Lower slowly until hands return near shoulder height before the stack touches down.',
      ],
      cues: [
        'Start handles at ear height',
        'Keep ribs pinned down',
        'Drive through full range',
      ],
      mistakes: [
        'Setting the seat too high and cutting off the bottom shoulder stretch.',
        'Arching the lower back off the pad to grind out heavy reps.',
        'Slamming the weight stack down between repetitions.',
      ],
    },

    'machine-lateral-raise': {
      exerciseId: 'machine-lateral-raise',
      archetype: 'shoulder_raise_upright',
      params: { variant: 'lateral', implement: 'machine' },
      dominantView: 'front',
      tempo: '2s up · 1s squeeze · 2-3s down',
      breathing: 'Exhale while raising pads to parallel; inhale during the controlled descent.',
      setup: [
        'Adjust seat height so your shoulder joints align directly with the machine pivot cams.',
        'Rest outer elbows and forearms snugly against the pads with light hand grip.',
        'Keep chest upright, shoulders depressed, and torso steady against the pad.',
      ],
      execution: [
        'Drive outward through the elbows to raise the pads smoothly to shoulder height.',
        'Pause for one second at the top without hiking the traps toward your ears.',
        'Lower slowly against the stack, stopping just before tension drops at the bottom.',
      ],
      cues: [
        'Align shoulders with pivot',
        'Drive pads with elbows',
        'Pause cleanly at parallel',
      ],
      mistakes: [
        'Sitting too high or low so the machine cam resists the elbows awkwardly.',
        'Gripping handles fiercely and curling with forearms instead of abducting.',
        'Jerking the torso backward to start the weight off the bottom stop.',
      ],
    },

    'cable-incline-fly': {
      exerciseId: 'cable-incline-fly',
      archetype: 'chest_fly',
      params: { implement: 'cable', benchAngleDeg: 30, cableOrigin: 'low' },
      dominantView: 'front',
      tempo: '2-3s open · 1s squeeze · 1-2s close',
      breathing: 'Inhale as arms open low; exhale as hands sweep up and together.',
      setup: [
        'Set both pulleys to the lowest setting and take a staggered stance centered ahead.',
        'Keep chest lifted, shoulder blades tucked back, and elbows softly bent at 15 degrees.',
        'Start with palms facing up and forward under light stretch tension.',
      ],
      execution: [
        'Sweep arms upward and inward in a wide scoop until hands meet at collarbone height.',
        'Squeeze the upper pecs hard for a beat without letting shoulders roll forward.',
        'Lower slowly back down along the same upward-diagonal arc to a chest stretch.',
      ],
      cues: [
        'Scoop low to upper chest',
        'Keep shoulders pinned back',
        'Squeeze at collarbone level',
      ],
      mistakes: [
        'Bending elbows and pressing the handles like a front raise.',
        'Shrugging traps upward as hands approach eye level.',
        'Standing too close to the stack so cable line pulls backward instead of down.',
      ],
    },

    'skull-crushers': {
      exerciseId: 'skull-crushers',
      archetype: 'tricep_overhead_skull',
      params: {
        variant: 'skullcrusher',
        stance: 'supine',
        implement: 'barbell',
        grip: 'pronated',
      },
      dominantView: 'front',
      tempo: '2-3s down · 1s stretch · 1s extend',
      breathing: 'Inhale while lowering behind the head; exhale as you extend to lockout.',
      setup: [
        'Lie flat on a bench with feet planted and shoulder blades tucked solidly beneath you.',
        'Hold a straight or EZ bar with a shoulder-width pronated grip over the upper chest.',
        'Angle upper arms slightly backward 10-15 degrees toward your head to keep tricep tension.',
      ],
      execution: [
        'Bend strictly at the elbows to lower the bar just behind the crown of your head.',
        'Keep elbows pointing toward the ceiling without flaring outward.',
        'Extend the triceps smoothly back to the starting angle slightly behind vertical.',
      ],
      cues: [
        'Angle arms slightly back',
        'Lower behind crown of head',
        'Keep elbows tucked narrow',
      ],
      mistakes: [
        'Flaring elbows wide to the sides as the bar lowers toward the face.',
        'Dropping upper arms forward toward the hips like a pullover on every rep.',
        'Using excessive weight that forces wrists to buckle backward.',
      ],
    },

    'dumbbell-skull-crushers': {
      exerciseId: 'dumbbell-skull-crushers',
      archetype: 'tricep_overhead_skull',
      params: {
        variant: 'skullcrusher',
        stance: 'supine',
        implement: 'dumbbell',
        grip: 'neutral',
      },
      dominantView: 'front',
      tempo: '2-3s down · 1s stretch · 1s extend',
      breathing: 'Inhale into the stretch beside the ears; exhale as elbows extend.',
      setup: [
        'Lie flat on a bench with feet planted and dumbbells held neutrally (palms facing in).',
        'Tilt upper arms back slightly 10-15 degrees past vertical for continuous load.',
        'Brace your core so ribs stay flat and lower back remains stable.',
      ],
      execution: [
        'Lower both dumbbells smoothly alongside your temples and ears by flexing only elbows.',
        'Pause briefly in the stretched bottom position while keeping upper arms locked.',
        'Extend both arms simultaneously back to the angled top position without flaring.',
      ],
      cues: [
        'Palms face each other',
        'Bells lower beside ears',
        'Upper arms stay tilted back',
      ],
      mistakes: [
        'Letting elbows flare apart and turning the movement into a narrow press.',
        'Swinging upper arms back and forth like a dumbbell pullover.',
        'Lowering dumbbells unevenly on the left and right sides.',
      ],
    },

    'dumbbell-tricep-kickback': {
      exerciseId: 'dumbbell-tricep-kickback',
      archetype: 'tricep_pushdown_kickback',
      params: { variant: 'kickback', implement: 'dumbbell', unilateral: true },
      dominantView: 'back',
      tempo: '1-2s extend · 1s hold · 2s lower',
      breathing: 'Exhale while locking out the elbow behind you; inhale as weight lowers.',
      setup: [
        'Support one hand and knee on a flat bench with torso parallel to the floor.',
        'Row the working upper arm up until it sits parallel to your torso and pinned to ribs.',
        'Start with the forearm hanging vertically down at 90 degrees.',
      ],
      execution: [
        'Extend strictly at the elbow to drive the dumbbell back until the arm is straight.',
        'Hold the peak contraction at horizontal for a full second without dropping the elbow.',
        'Lower the dumbbell slowly back to vertical without swinging past 90 degrees.',
      ],
      cues: [
        'Lock upper arm parallel',
        'Squeeze straight behind you',
        'Stop swing at vertical',
      ],
      mistakes: [
        'Dropping the elbow below torso height and turning the rep into a shoulder swing.',
        'Standing too upright so gravity barely resists the triceps at lockout.',
        'Swinging the dumbbell forward past vertical to use momentum.',
      ],
    },

    'cable-rope-overhead-tricep': {
      exerciseId: 'cable-rope-overhead-tricep',
      archetype: 'tricep_overhead_skull',
      params: {
        variant: 'overhead',
        stance: 'standard',
        implement: 'cable',
        cableOrigin: 'low',
        grip: 'rope',
      },
      dominantView: 'front',
      tempo: '2-3s back · 1s stretch · 1s extend',
      breathing: 'Inhale into the deep rope stretch; exhale as you extend and split ends.',
      setup: [
        'Attach a rope to a low or mid-low pulley and step forward facing away in split stance.',
        'Frame your head with upper arms angled upward and elbows pointed forward.',
        'Brace your abs tight and lean torso forward slightly for counterbalance.',
      ],
      execution: [
        'Let the rope pull hands deep behind your neck to maximize long-head tricep stretch.',
        'Extend elbows forward and upward, gently pulling the rope ends apart at lockout.',
        'Keep upper arms steady and control the return without slamming the weight stack.',
      ],
      cues: [
        'Split rope at lockout',
        'Deep stretch behind neck',
        'Elbows stay pointed up',
      ],
      mistakes: [
        'Flaring elbows wide as weight gets heavy instead of keeping them framed.',
        'Arching the lower back instead of hinging forward at the hips.',
        'Letting shoulders shrug up into the neck at full extension.',
      ],
    },

    'close-grip-bench-press': {
      exerciseId: 'close-grip-bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 0, implement: 'barbell', grip: 'close' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale and brace before descending; exhale while driving to lockout.',
      setup: [
        'Lie on a flat bench with shoulder blades retracted and feet planted firmly.',
        'Take a shoulder-width grip (hands inside smooth rings) so wrists stay stacked.',
        'Unrack over the shoulders and set your upper-back tightness.',
      ],
      execution: [
        'Lower the bar under control with elbows tucked close alongside your ribcage.',
        'Touch the lower chest or upper abdominal border with vertical forearms.',
        'Drive straight up through the triceps to full lockout over the shoulders.',
      ],
      cues: [
        'Shoulder-width grip, not touching',
        'Elbows skim the ribs',
        'Lock out with triceps',
      ],
      mistakes: [
        'Placing hands only inches apart and torqueing the wrists and elbows painfully.',
        'Flaring elbows outward and shifting load back to the pecs.',
        'Touching too high on the chest and letting elbows drop behind the bar.',
      ],
    },

    'assisted-dip-machine': {
      exerciseId: 'assisted-dip-machine',
      archetype: 'dip_pattern',
      params: { implement: 'machine', variant: 'assisted' },
      dominantView: 'back',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale during the controlled descent; exhale as you press up.',
      setup: [
        'Select counterbalance weight (more weight means more help) and kneel smoothly on pad.',
        'Grip parallel bars firmly with arms straight and shoulders depressed away from ears.',
        'Keep torso upright for tricep focus or lean slightly forward for chest.',
      ],
      execution: [
        'Lower smoothly until upper arms reach parallel with the floor and shoulders stay packed.',
        'Keep elbows tracking cleanly backward without rolling the shoulders forward.',
        'Press up through the palms to full elbow lockout while keeping knees steady on pad.',
      ],
      cues: [
        'Pack shoulders down first',
        'Control full depth cleanly',
        'Stay steady on knee pad',
      ],
      mistakes: [
        'Shrugging shoulders up toward the ears at the top and bottom.',
        'Bouncing off the knee pad or dropping too fast into shoulder hyperextension.',
        'Using too little assistance and turning reps into partial quarter-dips.',
      ],
    },

    'incline-chest-press-machine': {
      exerciseId: 'incline-chest-press-machine',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 30, implement: 'machine' },
      dominantView: 'front',
      tempo: '2-3s back · 1s pause · 1s press',
      breathing: 'Inhale as handles draw back; exhale while pressing up and forward.',
      setup: [
        'Adjust seat height so handles align with your upper sternum just below collarbones.',
        'Pin shoulder blades back into the angled pad and plant feet solidly.',
        'Hold handles with straight wrists and elbows slightly below shoulder height.',
      ],
      execution: [
        'Press the handles up and forward along the machine arc to near elbow lockout.',
        'Keep upper chest lifted and shoulders anchored against the backrest.',
        'Return slowly under control to a deep upper-pec stretch without resting the stack.',
      ],
      cues: [
        'Handles at upper chest',
        'Pin blades to backrest',
        'Control the deep stretch',
      ],
      mistakes: [
        'Sitting too low so handles jam up near shoulder level.',
        'Peeling shoulder blades off the backrest at the end of the press.',
        'Letting elbows flare above shoulder height during the eccentric.',
      ],
    },

    'decline-chest-press-machine': {
      exerciseId: 'decline-chest-press-machine',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: -15, implement: 'machine' },
      dominantView: 'front',
      tempo: '2-3s back · 1s pause · 1s press',
      breathing: 'Inhale on the return; exhale while driving handles down and forward.',
      setup: [
        'Set seat height so handles track naturally across the lower chest line.',
        'Retract shoulder blades into the pad and brace core to prevent lifting off seat.',
        'Grip handles neutrally or pronated with elbows comfortably tucked.',
      ],
      execution: [
        'Press forward and slightly downward along the machine path to strong lower-pec squeeze.',
        'Avoid rounding the shoulders forward off the pad at full extension.',
        'Lower slowly under load to a deep lower-chest stretch before pressing again.',
      ],
      cues: [
        'Press across lower pecs',
        'Keep shoulders down and back',
        'Squeeze inner chest hard',
      ],
      mistakes: [
        'Adjusting the seat too high so handles press straight into the mid-belly.',
        'Shrugging traps upward when fatigue sets in.',
        'Cutting the eccentric short by dropping weight onto the stack.',
      ],
    },

    'decline-dumbbell-bench-press': {
      exerciseId: 'decline-dumbbell-bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: -15, implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '2-3s down · 1s stretch · 1s press',
      breathing: 'Inhale while lowering outside lower pecs; exhale as bells press up.',
      setup: [
        'Hook ankles firmly into a mild 15-degree decline bench before lying back.',
        'Pin shoulder blades together into the pad and position bells over lower chest.',
        'Angle dumbbells slightly inward with forearms perpendicular to the floor.',
      ],
      execution: [
        'Lower dumbbells slowly outside the lower chest until you feel a strong pec stretch.',
        'Maintain a 45-degree elbow tuck so shoulders stay comfortably packed.',
        'Press straight up over the lower sternum in a subtle arc without banging bells.',
      ],
      cues: [
        'Lock ankles securely first',
        'Lower outside lower pecs',
        'Keep forearms straight up',
      ],
      mistakes: [
        'Drifting dumbbells too high toward the shoulders and neck.',
        'Dropping weights too fast without control on a decline angle.',
        'Letting elbows flare wide at the bottom stretch.',
      ],
    },

    'smith-machine-bench-press': {
      exerciseId: 'smith-machine-bench-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 0, implement: 'smith' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale on the guided descent; exhale as you drive the bar up.',
      setup: [
        'Center a flat bench inside the Smith frame so the fixed bar touches your mid-to-lower chest.',
        'Set safety stops one notch below chest touch height before loading heavy plates.',
        'Pin shoulder blades back and take a grip just outside shoulder width.',
      ],
      execution: [
        'Rotate wrists to unhook the bar and lower straight down along the rails to mid-chest.',
        'Keep elbows angled roughly 45 degrees and forearms aligned beneath the fixed track.',
        'Drive the bar straight up the rails to lockout without letting shoulders roll forward.',
      ],
      cues: [
        'Align bench with rail path',
        'Set safety catches first',
        'Keep elbows beneath bar',
      ],
      mistakes: [
        'Placing the bench too far forward or back so the fixed rail hits the neck or belly.',
        'Forgetting to set the bottom safety stops before pressing to failure.',
        'Flaring elbows wide because the machine stabilizes the bar.',
      ],
    },

    'smith-machine-incline-press': {
      exerciseId: 'smith-machine-incline-press',
      archetype: 'horizontal_press',
      params: { benchAngleDeg: 30, implement: 'smith' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale while lowering to upper chest; exhale smoothly on the drive.',
      setup: [
        'Set an adjustable bench to 30 degrees so the bar path aligns with your upper sternum.',
        'Set lower safety catches slightly below upper-chest touch height.',
        'Retract shoulder blades into the pad and grip just outside shoulder width.',
      ],
      execution: [
        'Unhook the bar and lower smoothly along the vertical rails to the upper chest.',
        'Keep wrists stacked and elbows tucked 45 degrees beneath the bar.',
        'Press straight up the guide rails until arms extend without lifting shoulders.',
      ],
      cues: [
        'Touch high below collarbones',
        'Bench aligned with rails',
        'Keep blades pinned back',
      ],
      mistakes: [
        'Setting the bench too upright (45+ degrees) and overloading front delts.',
        'Misaligning the bench so the bar drops onto the throat or mid-abs.',
        'Bouncing off the upper chest or skipping safety stops.',
      ],
    },

    'cable-decline-fly': {
      exerciseId: 'cable-decline-fly',
      archetype: 'chest_fly',
      params: { implement: 'cable', cableOrigin: 'high' },
      dominantView: 'front',
      tempo: '2-3s open · 1s squeeze · 1-2s close',
      breathing: 'Inhale as arms open high; exhale while sweeping hands down and together.',
      setup: [
        'Set both pulleys above head height and step forward into a stable split stance.',
        'Hinge slightly forward 15 degrees at the hips with chest proud and blades packed.',
        'Hold handles with elbows softly bent and shoulders depressed.',
      ],
      execution: [
        'Pull arms downward and inward along a wide arc until hands cross or meet at hip level.',
        'Squeeze the lower pecs hard for a full second without rolling shoulders forward.',
        'Control the eccentric smoothly upward until hands return near shoulder height.',
      ],
      cues: [
        'Sweep down toward pockets',
        'Keep chest lifted proud',
        'Hold squeeze at the bottom',
      ],
      mistakes: [
        'Turning the high-to-low fly into a tricep pushdown by bending and locking elbows.',
        'Rounding the upper back forward as hands come together.',
        'Letting the cables yank the arms too far behind the head.',
      ],
    },

    'incline-dumbbell-fly': {
      exerciseId: 'incline-dumbbell-fly',
      archetype: 'chest_fly',
      params: { benchAngleDeg: 30, implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '3s open · 1s stretch · 1-2s close',
      breathing: 'Inhale into the wide upper-chest stretch; exhale while sweeping up.',
      setup: [
        'Set bench to 30 degrees, retract shoulder blades, and plant feet firmly.',
        'Hold dumbbells overhead with palms facing inward and a fixed 15-degree elbow bend.',
        'Align wrists over the upper chest rather than over your face.',
      ],
      execution: [
        'Open arms slowly outward and slightly down until you feel a deep upper-chest stretch.',
        'Keep elbows slightly lower than shoulders and avoid dropping bells too deep.',
        'Sweep arms back up along the same arc, stopping just outside shoulder width.',
      ],
      cues: [
        '30-degree upper-pec arc',
        'Fixed soft elbow bend',
        'Stop short of clanking',
      ],
      mistakes: [
        'Setting bench too steep and stressing the anterior shoulder joint.',
        'Bending elbows into a press to handle too much weight.',
        'Touching dumbbells together at the top and losing chest tension.',
      ],
    },

    'chest-dips': {
      exerciseId: 'chest-dips',
      archetype: 'dip_pattern',
      params: { implement: 'bodyweight', variant: 'chest' },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale on the descent; exhale forcefully as you press up.',
      setup: [
        'Grip parallel bars slightly wider than shoulder width with straight arms.',
        'Lean torso forward roughly 20-30 degrees and tuck knees or ankles slightly forward.',
        'Depress shoulder blades down away from your ears before descending.',
      ],
      execution: [
        'Lower slowly while maintaining the forward torso lean until upper arms pass parallel.',
        'Allow elbows to angle out gently around 45 degrees to stretch the lower pecs.',
        'Press back up along that angled torso line to lockout without shrugging.',
      ],
      cues: [
        'Hold 25-degree forward lean',
        'Deep lower-chest stretch',
        'Push bars away cleanly',
      ],
      mistakes: [
        'Staying completely vertical so triceps take over from the lower chest.',
        'Dropping too deep with rounded shoulders and straining the front capsule.',
        'Swinging legs back and forth to bounce out of the bottom.',
      ],
    },

    'dumbbell-pullover': {
      exerciseId: 'dumbbell-pullover',
      archetype: 'pullover',
      params: { implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '3s stretch · 1s pause · 1-2s pull',
      breathing: 'Inhale deeply as dumbbell lowers behind head; exhale while pulling back.',
      setup: [
        'Lie across or lengthwise on a flat bench with shoulder blades supported and abs braced.',
        'Cup the inside top plate of one dumbbell with both palms overhead.',
        'Maintain a slight, fixed bend in the elbows and keep ribs pulled down.',
      ],
      execution: [
        'Lower the dumbbell slowly in a wide arc behind your head until chest and lats stretch.',
        'Keep hips low (if lying across bench) and avoid flaring the ribcage excessively.',
        'Pull the dumbbell back over the upper chest, stopping where pec and lat tension peaks.',
      ],
      cues: [
        'Keep ribs tucked down',
        'Long arc behind the head',
        'Pull with chest and lats',
      ],
      mistakes: [
        'Bending the elbows deeply behind the head and turning it into a skull crusher.',
        'Letting the lower back arch heavily to gain fake overhead range.',
        'Bringing the dumbbell all the way over the waist where tension disappears.',
      ],
    },

    'smith-machine-shoulder-press': {
      exerciseId: 'smith-machine-shoulder-press',
      archetype: 'vertical_press',
      params: { implement: 'smith', stance: 'seated', benchAngleDeg: 75 },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale while lowering to chin level; exhale as you drive overhead.',
      setup: [
        'Set an upright bench (75-85 degrees) so the bar travels cleanly past your nose and chin.',
        'Set safety stops at chin or upper-collarbone height before loading weight.',
        'Take a pronated grip just outside shoulder width with elbows tucked slightly forward.',
      ],
      execution: [
        'Unhook the bar and lower smoothly down the fixed rails to chin or collarbone level.',
        'Keep torso braced against the backrest without arching your lower back.',
        'Press straight up the rails to near lockout while keeping shoulders depressed.',
      ],
      cues: [
        'Bar clears nose cleanly',
        'Set chin-level safety stops',
        'Forearms stacked under bar',
      ],
      mistakes: [
        'Sitting too far forward or back so the fixed track hits your face or pulls wrists back.',
        'Flaring elbows wide behind the bar path.',
        'Arching lower back off the pad to compensate for heavy weight.',
      ],
    },

    'seated-barbell-overhead-press': {
      exerciseId: 'seated-barbell-overhead-press',
      archetype: 'vertical_press',
      params: { implement: 'barbell', stance: 'seated', benchAngleDeg: 75 },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1s press',
      breathing: 'Inhale and brace ribs before pressing; exhale once bar clears forehead.',
      setup: [
        'Set a rack-mounted upright bench (75-85 degrees) and plant feet wide for a stable base.',
        'Grip the bar just outside shoulder width with wrists straight and elbows slightly ahead.',
        'Unrack over the upper chest and pull ribs down so lower back stays neutral.',
      ],
      execution: [
        'Tuck your chin slightly and press the bar vertically past your nose and forehead.',
        'Shift torso slightly forward into full overhead alignment once the bar clears your head.',
        'Lower slowly under control back to the upper chest before initiating the next rep.',
      ],
      cues: [
        'Chin back on the press',
        'Keep lower back anchored',
        'Lock out directly overhead',
      ],
      mistakes: [
        'Pushing the bar out in front of your face instead of keeping a vertical path.',
        'Arching the lumbar spine violently off the backrest.',
        'Stopping reps at forehead height instead of lowering to upper chest.',
      ],
    },

    'arnold-press': {
      exerciseId: 'arnold-press',
      archetype: 'vertical_press',
      params: {
        implement: 'dumbbell',
        stance: 'seated',
        benchAngleDeg: 75,
        variant: 'arnold',
      },
      dominantView: 'front',
      tempo: '2-3s down · 1s pause · 1-2s press',
      breathing: 'Inhale as bells rotate inward at chin; exhale while rotating overhead.',
      setup: [
        'Sit upright on a 75-85 degree bench with feet planted and abs braced.',
        'Start with dumbbells held in front of your upper chest, palms facing you (supinated).',
        'Keep elbows tucked forward at chest level with shoulders depressed.',
      ],
      execution: [
        'Press upward while smoothly rotating your elbows out and palms forward (pronating).',
        'Finish overhead in a standard neutral-to-pronated lockout over the shoulder joints.',
        'Reverse the rotation under control back to the supinated front-rack position.',
      ],
      cues: [
        'Start palms facing you',
        'Rotate smoothly as you press',
        'Reverse arc on descent',
      ],
      mistakes: [
        'Flaring elbows wide before pressing instead of rotating continuously during the lift.',
        'Banging dumbbells together in front of the face or cutting the lower rotation short.',
        'Leaning back and arching the lower spine to heave heavy bells.',
      ],
    },

    'dumbbell-front-raise': {
      exerciseId: 'dumbbell-front-raise',
      archetype: 'shoulder_raise_upright',
      params: { variant: 'front_raise', implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '2s up · 1s hold · 2-3s down',
      breathing: 'Exhale while raising forward; inhale during the controlled lower.',
      setup: [
        'Stand tall with feet hip-width apart and dumbbells held in front of your thighs.',
        'Brace your core and glutes tightly so your torso never rocks backward.',
        'Keep a slight, fixed bend in the elbows with palms facing thighs or inward.',
      ],
      execution: [
        'Raise one or both dumbbells smoothly forward until arms reach shoulder height.',
        'Keep shoulders packed down away from your ears at the top hold.',
        'Lower slowly under gravity back to the thighs without swinging behind your hips.',
      ],
      cues: [
        'Zero torso swing',
        'Stop at eye-to-shoulder level',
        'Keep traps packed down',
      ],
      mistakes: [
        'Leaning backward and using hip momentum to swing heavy weights up.',
        'Raising bells well above head height where traps and joints take over.',
        'Shrugging the shoulders upward at the top of each repetition.',
      ],
    },

    'cable-front-raise': {
      exerciseId: 'cable-front-raise',
      archetype: 'shoulder_raise_upright',
      params: {
        variant: 'front_raise',
        implement: 'cable',
        cableOrigin: 'low',
      },
      dominantView: 'front',
      tempo: '2s up · 1s hold · 2-3s down',
      breathing: 'Exhale as arms sweep forward; inhale on the controlled eccentric.',
      setup: [
        'Set a pulley to the lowest notch with a straight bar, rope, or single D-handle.',
        'Face away from the stack, straddling or stepping past the cable in a split stance.',
        'Hold the attachment in front of your thighs with light tension already on the cable.',
      ],
      execution: [
        'Sweep the arm(s) forward with a soft fixed elbow bend up to shoulder height.',
        'Pause briefly at parallel while keeping torso upright and core braced.',
        'Lower under control against constant cable pull without letting the stack rest.',
      ],
      cues: [
        'Constant bottom tension',
        'Split stance for balance',
        'Smooth shoulder-height arc',
      ],
      mistakes: [
        'Standing too close to the pulley so the cable rubs awkwardly against the legs.',
        'Using body English or leaning forward to heave the handle upward.',
        'Bending elbows into a front curl instead of maintaining a long lever arm.',
      ],
    },

    'barbell-upright-row': {
      exerciseId: 'barbell-upright-row',
      archetype: 'shoulder_raise_upright',
      params: { variant: 'upright_row', implement: 'barbell', grip: 'pronated' },
      dominantView: 'front',
      tempo: '1-2s up · 1s hold · 2-3s down',
      breathing: 'Exhale while pulling elbows outward and up; inhale as bar lowers.',
      setup: [
        'Stand tall holding a barbell with a pronated grip just outside shoulder width.',
        'Brace your core and glutes, resting the bar lightly against the upper thighs.',
        'Choose a shoulder-width or slightly wider grip to protect the shoulder joint.',
      ],
      execution: [
        'Pull the bar close along your torso by driving elbows outward and upward.',
        'Stop when upper arms reach parallel with the floor and bar hits mid-to-upper chest.',
        'Lower the bar slowly along your torso back to straight-arm hang without bouncing.',
      ],
      cues: [
        'Shoulder-width grip protects joints',
        'Lead with elbows outward',
        'Stop at upper-chest height',
      ],
      mistakes: [
        'Taking a very narrow hand-touching grip that pinches the shoulder impingement zone.',
        'Pulling the bar all the way to the chin with internally rotated shoulders.',
        'Swinging the hips forward to jerk the barbell upward.',
      ],
    },

    'cable-upright-row': {
      exerciseId: 'cable-upright-row',
      archetype: 'shoulder_raise_upright',
      params: {
        variant: 'upright_row',
        implement: 'cable',
        cableOrigin: 'low',
        grip: 'pronated',
      },
      dominantView: 'front',
      tempo: '1-2s up · 1s hold · 2-3s down',
      breathing: 'Exhale on the upward elbow drive; inhale on the controlled descent.',
      setup: [
        'Attach a straight bar or rope to a low pulley and stand one step back from stack.',
        'Grip shoulder-width apart with arms straight and constant cable tension at bottom.',
        'Brace abs and keep chest tall without leaning backward.',
      ],
      execution: [
        'Lead with elbows out to the sides to pull the handle straight up along your torso.',
        'Pause at mid-to-upper chest height with upper arms horizontal and wrists neutral.',
        'Lower smoothly against the cable pull until arms straighten without resting the stack.',
      ],
      cues: [
        'Keep bar close to body',
        'Elbows high and out wide',
        'Wrists stay straight',
      ],
      mistakes: [
        'Leaning backward aggressively and turning the lift into a low row.',
        'Yanking with the wrists flexed instead of driving through the elbows.',
        'Pulling too high past chest level with narrow internal rotation.',
      ],
    },

    'tricep-dip-machine': {
      exerciseId: 'tricep-dip-machine',
      archetype: 'dip_pattern',
      params: { implement: 'machine', variant: 'machine' },
      dominantView: 'back',
      tempo: '2s up · 1s squeeze · 2s press',
      breathing: 'Exhale as you drive handles down; inhale while elbows rise cleanly.',
      setup: [
        'Adjust seat height and thigh strap so your torso stays anchored when pushing down.',
        'Grip handles close to your sides with shoulders depressed and chest upright.',
        'Keep elbows tucked back rather than flaring out to the sides.',
      ],
      execution: [
        'Press handles straight down through the palms until triceps reach full lockout.',
        'Squeeze the triceps hard at the bottom while keeping shoulders down away from ears.',
        'Allow handles to rise smoothly until elbows pass 90 degrees without shrugging.',
      ],
      cues: [
        'Lock torso under pad',
        'Keep elbows tucked behind',
        'Shoulders stay packed down',
      ],
      mistakes: [
        'Letting shoulders hike up toward the ears as the handles rise.',
        'Leaning far forward and turning the press into a lower-chest push.',
        'Bouncing off the top stop without controlling the eccentric.',
      ],
    },

    'tricep-extension-machine': {
      exerciseId: 'tricep-extension-machine',
      archetype: 'tricep_pushdown_kickback',
      params: { variant: 'pushdown', implement: 'machine' },
      dominantView: 'back',
      tempo: '2s flex · 1s hold · 1-2s extend',
      breathing: 'Exhale while pressing forearms down; inhale as arms return upward.',
      setup: [
        'Adjust seat height so your elbow joints align directly with the machine pivot axis.',
        'Rest upper arms flat along the arm pad and grip the handles lightly.',
        'Keep torso upright against the backrest with wrists kept straight.',
      ],
      execution: [
        'Extend both elbows simultaneously to press handles down to full lockout.',
        'Hold the peak tricep contraction for one second without lifting elbows off the pad.',
        'Control the return back to deep elbow flexion before the stack touches down.',
      ],
      cues: [
        'Align elbows with pivot',
        'Keep upper arms glued down',
        'Squeeze full lockout',
      ],
      mistakes: [
        'Sitting too high or low so elbows slide forward and backward on the pad.',
        'Curling wrists forcefully instead of keeping neutral forearm alignment.',
        'Lifting elbows off the pad to heave extra weight.',
      ],
    },

    'dumbbell-overhead-tricep-ext': {
      exerciseId: 'dumbbell-overhead-tricep-ext',
      archetype: 'tricep_overhead_skull',
      params: { variant: 'overhead', stance: 'standard', implement: 'dumbbell' },
      dominantView: 'front',
      tempo: '2-3s down · 1s stretch · 1s press',
      breathing: 'Inhale into the deep overhead stretch; exhale as you extend arms.',
      setup: [
        'Stand tall or sit upright with abs braced and ribs tucked cleanly over your pelvis.',
        'Cup the inside top plate of one dumbbell with both hands and press it overhead.',
        'Point elbows upward and slightly forward alongside your head.',
      ],
      execution: [
        'Lower the dumbbell smoothly behind your head by flexing strictly at the elbows.',
        'Pause briefly in the deep tricep stretch while keeping elbows close together.',
        'Extend both triceps strongly to press the dumbbell straight back overhead.',
      ],
      cues: [
        'Elbows point toward ceiling',
        'Deep stretch behind neck',
        'Keep ribs braced flat',
      ],
      mistakes: [
        'Flaring elbows wide apart on the descent and turning it into an awkward press.',
        'Overarching the lower back when fatigue sets in.',
        'Cutting depth short instead of getting a full long-head stretch.',
      ],
    },

    'cable-tricep-kickback': {
      exerciseId: 'cable-tricep-kickback',
      archetype: 'tricep_pushdown_kickback',
      params: {
        variant: 'kickback',
        implement: 'cable',
        cableOrigin: 'low',
        unilateral: true,
      },
      dominantView: 'back',
      tempo: '1-2s extend · 1s squeeze · 2s return',
      breathing: 'Exhale while locking out backward; inhale during the controlled return.',
      setup: [
        'Set a pulley to hip or mid-low height and hold the bare cable ball or single handle.',
        'Step back, hinge at the hips around 45 degrees, and brace your free hand on the frame.',
        'Pin the working upper arm parallel to your torso before starting.',
      ],
      execution: [
        'Extend only at the elbow to drive the hand straight back to full arm extension.',
        'Squeeze the tricep hard for one full second while upper arm stays motionless.',
        'Control the forearm back to 90 degrees without letting the elbow drop forward.',
      ],
      cues: [
        'Pin upper arm to torso',
        'Constant tension at 90 degrees',
        'Lock elbow straight back',
      ],
      mistakes: [
        'Dropping and swinging the upper arm like a row instead of isolating the elbow.',
        'Standing too upright so the cable line pulls down rather than forward.',
        'Twisting the torso open to force out extra range.',
      ],
    },

    'single-arm-cable-tricep-pushdown': {
      exerciseId: 'single-arm-cable-tricep-pushdown',
      archetype: 'tricep_pushdown_kickback',
      params: {
        variant: 'pushdown',
        implement: 'cable',
        cableOrigin: 'high',
        unilateral: true,
        grip: 'neutral',
      },
      dominantView: 'back',
      tempo: '2s up · 1s squeeze · 1s press',
      breathing: 'Exhale on the downward extension; inhale as the forearm rises smoothly.',
      setup: [
        'Attach a single D-handle or hold the cable ball directly on a high pulley.',
        'Stand tall with a slight forward lean, free hand braced on hip or frame, elbow pinned.',
        'Start with forearm above parallel in full elbow flexion with neutral wrist.',
      ],
      execution: [
        'Drive the hand straight down by extending only the elbow until the tricep locks out.',
        'Hold the bottom squeeze for a beat with shoulder depressed and torso square.',
        'Control the cable smoothly upward past 90 degrees without letting the elbow drift.',
      ],
      cues: [
        'Pin single elbow to ribs',
        'Keep torso square and still',
        'Full flexion to full lock',
      ],
      mistakes: [
        'Twisting the shoulder or leaning sideways to push heavier weight down.',
        'Letting the elbow float forward away from the ribcage.',
        'Cutting off top elbow flexion where the tricep stretches.',
      ],
    },
  });

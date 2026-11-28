import type {
  BodyMuscleZoneId,
  JointPose,
  Point2D,
  SvgCircleElementSpec,
  SvgPathElementSpec,
} from '../types';

const UNIT_TO_ZONE: Readonly<Record<string, BodyMuscleZoneId>> = {
  upper_chest: 'chest',
  lower_chest: 'chest',
  serratus_anterior: 'chest',
  anterior_deltoid: 'front_delts',
  lateral_deltoid: 'side_delts',
  posterior_deltoid: 'rear_delts',
  biceps_long_head: 'biceps',
  biceps_short_head: 'biceps',
  brachialis: 'biceps',
  triceps_long_head: 'triceps',
  triceps_lateral_head: 'triceps',
  triceps_medial_head: 'triceps',
  upper_trapezius: 'traps',
  middle_trapezius: 'traps',
  lower_trapezius: 'traps',
  latissimus_dorsi: 'lats',
  teres_major: 'lats',
  rhomboid: 'upper_back',
  supraspinatus: 'upper_back',
  subscapularis: 'upper_back',
  infraspinatus: 'rear_delts',
  teres_minor: 'rear_delts',
  upper_abs: 'abs',
  lower_abs: 'abs',
  psoas_major: 'abs',
  iliacus: 'quads',
  upper_oblique: 'obliques',
  lower_oblique: 'obliques',
  rectus_femoris: 'quads',
  vastus_lateralis: 'quads',
  vastus_medialis: 'quads',
  vastus_intermedius: 'quads',
  biceps_femoris_long_head: 'hamstrings',
  biceps_femoris_short_head: 'hamstrings',
  semitendinosus: 'hamstrings',
  semimembranosus: 'hamstrings',
  gluteus_maximus: 'glutes',
  gluteus_medius: 'glutes',
  gluteus_minimus: 'glutes',
  adductor_longus: 'adductors',
  adductor_magnus: 'adductors',
  gracilis: 'adductors',
  gastrocnemius_medial_head: 'calves',
  gastrocnemius_lateral_head: 'calves',
  soleus: 'calves',
  tibialis_anterior: 'tibialis',
  brachioradialis: 'forearms',
  forearm_flexors: 'forearms',
  forearm_extensors: 'forearms',
  upper_erector_spinae: 'spinal_erectors',
  lower_erector_spinae: 'spinal_erectors',
};

export function unitIdsToBodyZones(
  unitIds: readonly string[],
): BodyMuscleZoneId[] {
  const zones: BodyMuscleZoneId[] = [];
  const seen = new Set<BodyMuscleZoneId>();
  for (const unitId of unitIds) {
    const zone = UNIT_TO_ZONE[unitId];
    if (zone && !seen.has(zone)) {
      seen.add(zone);
      zones.push(zone);
    }
  }
  return zones;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

function fmt(n: number): string {
  if (!Number.isFinite(n)) return '0';
  return Number(n.toFixed(2)).toString();
}

function safePoint(p: Point2D): Point2D {
  return {
    x: Number.isFinite(p.x) ? p.x : 120,
    y: Number.isFinite(p.y) ? p.y : 105,
  };
}

function lerpPoint(a: Point2D, b: Point2D, k: number): Point2D {
  const pa = safePoint(a);
  const pb = safePoint(b);
  return {
    x: pa.x + (pb.x - pa.x) * k,
    y: pa.y + (pb.y - pa.y) * k,
  };
}

function lerpOptionalPoint(
  aOpt: Point2D | undefined,
  bOpt: Point2D | undefined,
  aFallback: Point2D,
  bFallback: Point2D,
  k: number,
): Point2D | undefined {
  if (!aOpt && !bOpt) return undefined;
  return lerpPoint(aOpt ?? aFallback, bOpt ?? bFallback, k);
}

export function interpolatePose(
  start: JointPose,
  end: JointPose,
  t: number,
): JointPose {
  const clamped = clamp01(t);
  const eased = 0.5 - 0.5 * Math.cos(Math.PI * clamped);

  return {
    head: lerpPoint(start.head, end.head, eased),
    neck: lerpPoint(start.neck, end.neck, eased),
    shoulder: lerpPoint(start.shoulder, end.shoulder, eased),
    elbow: lerpPoint(start.elbow, end.elbow, eased),
    wrist: lerpPoint(start.wrist, end.wrist, eased),
    ribcage: lerpPoint(start.ribcage, end.ribcage, eased),
    hip: lerpPoint(start.hip, end.hip, eased),
    knee: lerpPoint(start.knee, end.knee, eased),
    ankle: lerpPoint(start.ankle, end.ankle, eased),
    toe: lerpPoint(start.toe, end.toe, eased),
    farShoulder: lerpOptionalPoint(
      start.farShoulder,
      end.farShoulder,
      start.shoulder,
      end.shoulder,
      eased,
    ),
    farElbow: lerpOptionalPoint(
      start.farElbow,
      end.farElbow,
      start.elbow,
      end.elbow,
      eased,
    ),
    farWrist: lerpOptionalPoint(
      start.farWrist,
      end.farWrist,
      start.wrist,
      end.wrist,
      eased,
    ),
    farHip: lerpOptionalPoint(
      start.farHip,
      end.farHip,
      start.hip,
      end.hip,
      eased,
    ),
    farKnee: lerpOptionalPoint(
      start.farKnee,
      end.farKnee,
      start.knee,
      end.knee,
      eased,
    ),
    farAnkle: lerpOptionalPoint(
      start.farAnkle,
      end.farAnkle,
      start.ankle,
      end.ankle,
      eased,
    ),
    farToe: lerpOptionalPoint(
      start.farToe,
      end.farToe,
      start.toe,
      end.toe,
      eased,
    ),
  };
}

function addVec(a: Point2D, b: Point2D): Point2D {
  return { x: a.x + b.x, y: a.y + b.y };
}

function scaleVec(v: Point2D, s: number): Point2D {
  return { x: v.x * s, y: v.y * s };
}

function subVec(a: Point2D, b: Point2D): Point2D {
  return { x: a.x - b.x, y: a.y - b.y };
}

function dotVec(a: Point2D, b: Point2D): number {
  return a.x * b.x + a.y * b.y;
}

function unitDir(a: Point2D, b: Point2D, fallback: Point2D): Point2D {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (!Number.isFinite(len) || len < 1e-4) {
    return fallback;
  }
  return { x: dx / len, y: dy / len };
}

function circlePath(center: Point2D, r: number): string {
  const c = safePoint(center);
  const rad = Math.max(0.5, Number.isFinite(r) ? r : 2);
  const k = rad * 0.5523;
  const top = { x: c.x, y: c.y - rad };
  const right = { x: c.x + rad, y: c.y };
  const bottom = { x: c.x, y: c.y + rad };
  const left = { x: c.x - rad, y: c.y };
  return [
    `M ${fmt(top.x)} ${fmt(top.y)}`,
    `C ${fmt(top.x + k)} ${fmt(top.y)} ${fmt(right.x)} ${fmt(right.y - k)} ${fmt(right.x)} ${fmt(right.y)}`,
    `C ${fmt(right.x)} ${fmt(right.y + k)} ${fmt(bottom.x + k)} ${fmt(bottom.y)} ${fmt(bottom.x)} ${fmt(bottom.y)}`,
    `C ${fmt(bottom.x - k)} ${fmt(bottom.y)} ${fmt(left.x)} ${fmt(left.y + k)} ${fmt(left.x)} ${fmt(left.y)}`,
    `C ${fmt(left.x)} ${fmt(left.y - k)} ${fmt(top.x - k)} ${fmt(top.y)} ${fmt(top.x)} ${fmt(top.y)}`,
    'Z',
  ].join(' ');
}

/**
 * Generates a tapered anatomical capsule with cubic-bezier semicircular end-caps
 * and optional mid-belly muscular contour. Guards against zero-length segments.
 */
export function taperedCapsulePath(
  start: Point2D,
  end: Point2D,
  rStart: number,
  rEnd: number,
  rMid?: number,
  asymmetricFrontShift = 0,
): string {
  const a = safePoint(start);
  const b = safePoint(end);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const r0 = Math.max(0.8, Number.isFinite(rStart) ? rStart : 3);
  const r1 = Math.max(0.8, Number.isFinite(rEnd) ? rEnd : 3);

  if (!Number.isFinite(len) || len < 1e-4) {
    return circlePath(a, Math.max(r0, r1));
  }

  const u: Point2D = { x: dx / len, y: dy / len };
  const n: Point2D = { x: -u.y, y: u.x };
  const mid: Point2D = { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 };
  const midRad = Number.isFinite(rMid) ? (rMid as number) : (r0 + r1) * 0.52;

  const p1 = addVec(a, scaleVec(n, r0));
  const p2 = addVec(b, scaleVec(n, r1));
  const p3 = addVec(b, scaleVec(n, -r1));
  const p4 = addVec(a, scaleVec(n, -r0));

  const cTopOffset = 2 * (midRad + asymmetricFrontShift) - 0.5 * (r0 + r1);
  const cBotOffset = 2 * (midRad - asymmetricFrontShift) - 0.5 * (r0 + r1);
  const ctrlTop = addVec(mid, scaleVec(n, cTopOffset));
  const ctrlBot = addVec(mid, scaleVec(n, -cBotOffset));

  const capB1 = addVec(p2, scaleVec(u, r1 * 1.333));
  const capB2 = addVec(p3, scaleVec(u, r1 * 1.333));
  const capA1 = addVec(p4, scaleVec(u, -r0 * 1.333));
  const capA2 = addVec(p1, scaleVec(u, -r0 * 1.333));

  return [
    `M ${fmt(p1.x)} ${fmt(p1.y)}`,
    `Q ${fmt(ctrlTop.x)} ${fmt(ctrlTop.y)} ${fmt(p2.x)} ${fmt(p2.y)}`,
    `C ${fmt(capB1.x)} ${fmt(capB1.y)} ${fmt(capB2.x)} ${fmt(capB2.y)} ${fmt(p3.x)} ${fmt(p3.y)}`,
    `Q ${fmt(ctrlBot.x)} ${fmt(ctrlBot.y)} ${fmt(p4.x)} ${fmt(p4.y)}`,
    `C ${fmt(capA1.x)} ${fmt(capA1.y)} ${fmt(capA2.x)} ${fmt(capA2.y)} ${fmt(p1.x)} ${fmt(p1.y)}`,
    'Z',
  ].join(' ');
}

function getFrontNormal(pose: JointPose): Point2D {
  const torsoDir = unitDir(pose.hip, pose.ribcage, { x: 0, y: -1 });
  const cwNormal: Point2D = { x: -torsoDir.y, y: torsoDir.x };

  const footVec = subVec(pose.toe, pose.ankle);
  const footDot = dotVec(footVec, cwNormal);
  if (Math.abs(footDot) > 1.5) {
    return footDot > 0 ? cwNormal : scaleVec(cwNormal, -1);
  }

  const kneeVec = subVec(pose.knee, pose.hip);
  const kneeDot = dotVec(kneeVec, cwNormal);
  if (Math.abs(kneeDot) > 1.5) {
    return kneeDot > 0 ? cwNormal : scaleVec(cwNormal, -1);
  }

  const armVec = subVec(pose.wrist, pose.shoulder);
  const armDot = dotVec(armVec, cwNormal);
  if (Math.abs(armDot) > 1.5) {
    return armDot > 0 ? cwNormal : scaleVec(cwNormal, -1);
  }

  return cwNormal;
}

const NEAR_FILL = '#2c2c2e';
const NEAR_STROKE = '#48484a';
const FAR_FILL = '#1f1f22';
const FAR_STROKE = '#343438';

export function renderVolumetricMannequin(
  pose: JointPose,
): (SvgPathElementSpec | SvgCircleElementSpec)[] {
  const elements: (SvgPathElementSpec | SvgCircleElementSpec)[] = [];
  const frontN = getFrontNormal(pose);
  const torsoDir = unitDir(pose.hip, pose.ribcage, { x: 0, y: -1 });
  const cwNormal: Point2D = { x: -torsoDir.y, y: torsoDir.x };
  const frontSign = dotVec(frontN, cwNormal) >= 0 ? 1 : -1;

  // 1. Far-side leg (if present)
  if (pose.farHip && pose.farKnee && pose.farAnkle) {
    const farToe = pose.farToe ?? {
      x: pose.farAnkle.x + (pose.toe.x - pose.ankle.x),
      y: pose.farAnkle.y + (pose.toe.y - pose.ankle.y),
    };
    elements.push(
      {
        kind: 'path',
        key: 'mannequin-far-thigh',
        d: taperedCapsulePath(
          pose.farHip,
          pose.farKnee,
          7.8,
          5.1,
          7.6,
          frontSign * 0.8,
        ),
        fill: FAR_FILL,
        stroke: FAR_STROKE,
        strokeWidth: 1.0,
      },
      {
        kind: 'path',
        key: 'mannequin-far-calf',
        d: taperedCapsulePath(
          pose.farKnee,
          pose.farAnkle,
          4.9,
          2.8,
          5.3,
          -frontSign * 0.9,
        ),
        fill: FAR_FILL,
        stroke: FAR_STROKE,
        strokeWidth: 1.0,
      },
      {
        kind: 'path',
        key: 'mannequin-far-foot',
        d: taperedCapsulePath(pose.farAnkle, farToe, 3.0, 2.0, 2.6),
        fill: FAR_FILL,
        stroke: FAR_STROKE,
        strokeWidth: 1.0,
      },
    );
  }

  // 2. Far-side arm (if present)
  if (pose.farShoulder && pose.farElbow && pose.farWrist) {
    elements.push(
      {
        kind: 'path',
        key: 'mannequin-far-upper-arm',
        d: taperedCapsulePath(pose.farShoulder, pose.farElbow, 4.9, 3.7, 4.8),
        fill: FAR_FILL,
        stroke: FAR_STROKE,
        strokeWidth: 1.0,
      },
      {
        kind: 'path',
        key: 'mannequin-far-forearm',
        d: taperedCapsulePath(pose.farElbow, pose.farWrist, 3.6, 2.3, 3.5),
        fill: FAR_FILL,
        stroke: FAR_STROKE,
        strokeWidth: 1.0,
      },
      {
        kind: 'circle',
        key: 'mannequin-far-hand',
        cx: pose.farWrist.x,
        cy: pose.farWrist.y,
        r: 2.5,
        fill: FAR_FILL,
        stroke: FAR_STROKE,
        strokeWidth: 1.0,
      },
    );
  }

  // 3. Pelvis + Torso V-taper
  const pelvisCenter = addVec(pose.hip, scaleVec(frontN, -1.2));
  elements.push(
    {
      kind: 'circle',
      key: 'mannequin-pelvis',
      cx: pelvisCenter.x,
      cy: pelvisCenter.y,
      r: 8.6,
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'mannequin-torso-lower',
      d: taperedCapsulePath(
        pose.hip,
        pose.ribcage,
        7.8,
        10.2,
        8.6,
        frontSign * 1.1,
      ),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'mannequin-torso-upper',
      d: taperedCapsulePath(
        pose.ribcage,
        pose.neck,
        10.0,
        5.8,
        9.4,
        frontSign * 0.9,
      ),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
  );

  // 4. Near leg
  elements.push(
    {
      kind: 'path',
      key: 'mannequin-near-thigh',
      d: taperedCapsulePath(
        pose.hip,
        pose.knee,
        8.4,
        5.4,
        8.2,
        frontSign * 1.0,
      ),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'mannequin-near-calf',
      d: taperedCapsulePath(
        pose.knee,
        pose.ankle,
        5.2,
        3.0,
        5.7,
        -frontSign * 1.1,
      ),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'mannequin-near-foot',
      d: taperedCapsulePath(pose.ankle, pose.toe, 3.2, 2.2, 2.8),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
  );

  // 5. Neck + Head
  elements.push(
    {
      kind: 'path',
      key: 'mannequin-neck',
      d: taperedCapsulePath(pose.neck, pose.head, 4.0, 3.4, 3.7),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'circle',
      key: 'mannequin-head',
      cx: pose.head.x,
      cy: pose.head.y,
      r: 8.2,
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
  );

  // 6. Near arm + deltoid cap
  elements.push(
    {
      kind: 'circle',
      key: 'mannequin-deltoid-cap',
      cx: pose.shoulder.x,
      cy: pose.shoulder.y,
      r: 6.0,
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'mannequin-near-upper-arm',
      d: taperedCapsulePath(pose.shoulder, pose.elbow, 5.3, 4.0, 5.2),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'mannequin-near-forearm',
      d: taperedCapsulePath(pose.elbow, pose.wrist, 3.9, 2.5, 3.8),
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
    {
      kind: 'circle',
      key: 'mannequin-near-hand',
      cx: pose.wrist.x,
      cy: pose.wrist.y,
      r: 2.8,
      fill: NEAR_FILL,
      stroke: NEAR_STROKE,
      strokeWidth: 1.2,
    },
  );

  return elements;
}

function buildZoneGlowPath(
  zone: BodyMuscleZoneId,
  pose: JointPose,
  frontN: Point2D,
): string {
  const torsoDir = unitDir(pose.hip, pose.ribcage, { x: 0, y: -1 });
  const backN = scaleVec(frontN, -1);

  const thighDir = unitDir(pose.hip, pose.knee, { x: 0, y: 1 });
  const thighCw: Point2D = { x: -thighDir.y, y: thighDir.x };
  const thighFront =
    dotVec(thighCw, frontN) >= 0 ? thighCw : scaleVec(thighCw, -1);
  const thighBack = scaleVec(thighFront, -1);

  const calfDir = unitDir(pose.knee, pose.ankle, { x: 0, y: 1 });
  const calfCw: Point2D = { x: -calfDir.y, y: calfDir.x };
  const calfFront =
    dotVec(calfCw, frontN) >= 0 ? calfCw : scaleVec(calfCw, -1);
  const calfBack = scaleVec(calfFront, -1);

  const armDir = unitDir(pose.shoulder, pose.elbow, { x: 0, y: 1 });
  const armCw: Point2D = { x: -armDir.y, y: armDir.x };
  const armFront = dotVec(armCw, frontN) >= 0 ? armCw : scaleVec(armCw, -1);
  const armBack = scaleVec(armFront, -1);

  switch (zone) {
    case 'chest': {
      const a = addVec(pose.ribcage, addVec(scaleVec(frontN, 4.8), scaleVec(torsoDir, 2.5)));
      const b = addVec(pose.ribcage, addVec(scaleVec(frontN, 5.2), scaleVec(torsoDir, -3.5)));
      return taperedCapsulePath(a, b, 3.6, 3.2, 4.2);
    }
    case 'front_delts': {
      const a = addVec(pose.shoulder, scaleVec(frontN, 3.2));
      const b = addVec(pose.shoulder, addVec(scaleVec(frontN, 2.4), scaleVec(armDir, 5.5)));
      return taperedCapsulePath(a, b, 3.4, 2.4, 3.3);
    }
    case 'side_delts': {
      const a = addVec(pose.shoulder, scaleVec(torsoDir, 2.2));
      const b = addVec(pose.shoulder, scaleVec(armDir, 6.0));
      return taperedCapsulePath(a, b, 3.8, 2.5, 3.7);
    }
    case 'rear_delts': {
      const a = addVec(pose.shoulder, scaleVec(backN, 3.4));
      const b = addVec(pose.shoulder, addVec(scaleVec(backN, 2.6), scaleVec(armDir, 5.5)));
      return taperedCapsulePath(a, b, 3.4, 2.3, 3.2);
    }
    case 'lats': {
      const a = addVec(pose.ribcage, addVec(scaleVec(backN, 3.8), scaleVec(torsoDir, 1.5)));
      const b = addVec(pose.hip, addVec(scaleVec(backN, 3.2), scaleVec(torsoDir, 7.0)));
      return taperedCapsulePath(a, b, 4.4, 2.6, 4.0);
    }
    case 'upper_back': {
      const a = addVec(pose.neck, addVec(scaleVec(backN, 3.4), scaleVec(torsoDir, -2.0)));
      const b = addVec(pose.ribcage, scaleVec(backN, 4.4));
      return taperedCapsulePath(a, b, 3.5, 4.2, 4.3);
    }
    case 'traps': {
      const a = addVec(pose.neck, scaleVec(backN, 2.0));
      const b = addVec(pose.shoulder, addVec(scaleVec(backN, 1.8), scaleVec(torsoDir, 2.0)));
      return taperedCapsulePath(a, b, 3.4, 3.0, 3.6);
    }
    case 'biceps': {
      const a = addVec(lerpPoint(pose.shoulder, pose.elbow, 0.22), scaleVec(armFront, 2.2));
      const b = addVec(lerpPoint(pose.shoulder, pose.elbow, 0.78), scaleVec(armFront, 1.8));
      return taperedCapsulePath(a, b, 2.6, 2.4, 3.3);
    }
    case 'triceps': {
      const a = addVec(lerpPoint(pose.shoulder, pose.elbow, 0.18), scaleVec(armBack, 2.4));
      const b = addVec(lerpPoint(pose.shoulder, pose.elbow, 0.76), scaleVec(armBack, 2.0));
      return taperedCapsulePath(a, b, 2.9, 2.3, 3.4);
    }
    case 'forearms': {
      const a = lerpPoint(pose.elbow, pose.wrist, 0.14);
      const b = lerpPoint(pose.elbow, pose.wrist, 0.65);
      return taperedCapsulePath(a, b, 2.7, 1.8, 2.9);
    }
    case 'abs': {
      const a = addVec(lerpPoint(pose.hip, pose.ribcage, 0.78), scaleVec(frontN, 4.6));
      const b = addVec(lerpPoint(pose.hip, pose.ribcage, 0.2), scaleVec(frontN, 4.2));
      return taperedCapsulePath(a, b, 3.0, 2.8, 3.4);
    }
    case 'obliques': {
      const a = addVec(lerpPoint(pose.hip, pose.ribcage, 0.7), scaleVec(frontN, 1.5));
      const b = addVec(lerpPoint(pose.hip, pose.ribcage, 0.18), scaleVec(frontN, 1.6));
      return taperedCapsulePath(a, b, 2.8, 3.0, 3.3);
    }
    case 'spinal_erectors': {
      const a = addVec(lerpPoint(pose.hip, pose.ribcage, 0.72), scaleVec(backN, 4.0));
      const b = addVec(lerpPoint(pose.hip, pose.ribcage, 0.12), scaleVec(backN, 4.2));
      return taperedCapsulePath(a, b, 2.6, 3.0, 3.2);
    }
    case 'glutes': {
      const a = addVec(pose.hip, addVec(scaleVec(backN, 3.8), scaleVec(torsoDir, 1.5)));
      const b = addVec(lerpPoint(pose.hip, pose.knee, 0.18), scaleVec(thighBack, 3.8));
      return taperedCapsulePath(a, b, 4.6, 3.6, 5.2);
    }
    case 'quads': {
      const a = addVec(lerpPoint(pose.hip, pose.knee, 0.18), scaleVec(thighFront, 3.2));
      const b = addVec(lerpPoint(pose.hip, pose.knee, 0.82), scaleVec(thighFront, 2.6));
      return taperedCapsulePath(a, b, 3.8, 2.8, 4.5);
    }
    case 'hamstrings': {
      const a = addVec(lerpPoint(pose.hip, pose.knee, 0.2), scaleVec(thighBack, 3.2));
      const b = addVec(lerpPoint(pose.hip, pose.knee, 0.82), scaleVec(thighBack, 2.4));
      return taperedCapsulePath(a, b, 3.6, 2.6, 4.2);
    }
    case 'adductors': {
      const a = lerpPoint(pose.hip, pose.knee, 0.16);
      const b = lerpPoint(pose.hip, pose.knee, 0.68);
      return taperedCapsulePath(a, b, 3.5, 2.2, 3.4);
    }
    case 'calves': {
      const a = addVec(lerpPoint(pose.knee, pose.ankle, 0.14), scaleVec(calfBack, 2.5));
      const b = addVec(lerpPoint(pose.knee, pose.ankle, 0.62), scaleVec(calfBack, 2.0));
      return taperedCapsulePath(a, b, 3.0, 2.0, 3.6);
    }
    case 'tibialis': {
      const a = addVec(lerpPoint(pose.knee, pose.ankle, 0.18), scaleVec(calfFront, 2.1));
      const b = addVec(lerpPoint(pose.knee, pose.ankle, 0.72), scaleVec(calfFront, 1.7));
      return taperedCapsulePath(a, b, 2.2, 1.5, 2.4);
    }
  }
}

export function renderBodyMuscleGlows(
  pose: JointPose,
  phase: number,
  primaryZones: readonly BodyMuscleZoneId[],
  secondaryZones: readonly BodyMuscleZoneId[],
): SvgPathElementSpec[] {
  const clamped = clamp01(phase);
  const frontN = getFrontNormal(pose);
  const primaryOpacity = 0.45 + 0.45 * Math.sin((clamped * Math.PI) / 2);
  const secondaryOpacity = 0.28 + 0.25 * clamped;

  const glows: SvgPathElementSpec[] = [];
  const primarySet = new Set<BodyMuscleZoneId>();
  const secondarySet = new Set<BodyMuscleZoneId>();

  for (const zone of secondaryZones) {
    if (secondarySet.has(zone)) continue;
    secondarySet.add(zone);
  }

  for (const zone of primaryZones) {
    if (primarySet.has(zone)) continue;
    primarySet.add(zone);
  }

  for (const zone of secondarySet) {
    if (primarySet.has(zone)) continue;
    glows.push({
      kind: 'path',
      key: `glow-secondary-${zone}`,
      d: buildZoneGlowPath(zone, pose, frontN),
      fill: '#ff9f0a',
      opacity: Number(secondaryOpacity.toFixed(3)),
    });
  }

  for (const zone of primarySet) {
    glows.push({
      kind: 'path',
      key: `glow-primary-${zone}`,
      d: buildZoneGlowPath(zone, pose, frontN),
      fill: '#64d2ff',
      opacity: Number(primaryOpacity.toFixed(3)),
    });
  }

  return glows;
}

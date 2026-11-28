import type {
  Point2D,
  SvgCircleElementSpec,
  SvgLineElementSpec,
  SvgPathElementSpec,
} from '../types';

export type EquipmentElement =
  | SvgPathElementSpec
  | SvgLineElementSpec
  | SvgCircleElementSpec;

export const FLOOR_Y = 192;

const STEEL_DARK = '#3a3a3c';
const STEEL_LIGHT = '#636366';
const BAR_METAL = '#8e8e93';
const PAD_FILL = '#1c1c1e';
const PAD_TRIM = '#3a3a3c';
const PLATE_BLUE = '#0a84ff';
const ACCENT_CYAN = '#64d2ff';

function clampX(x: number): number {
  if (!Number.isFinite(x)) return 120;
  return Math.max(8, Math.min(232, x));
}

function clampY(y: number): number {
  if (!Number.isFinite(y)) return 105;
  return Math.max(8, Math.min(202, y));
}

function fmt(n: number): string {
  if (!Number.isFinite(n)) return '0';
  return Number(n.toFixed(2)).toString();
}

function rectPath(
  x: number,
  y: number,
  w: number,
  h: number,
  r = 2,
): string {
  const x0 = clampX(x);
  const y0 = clampY(y);
  const x1 = clampX(x + w);
  const y1 = clampY(y + h);
  const rad = Math.max(0, Math.min(r, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2));
  return [
    `M ${fmt(x0 + rad)} ${fmt(y0)}`,
    `L ${fmt(x1 - rad)} ${fmt(y0)}`,
    `Q ${fmt(x1)} ${fmt(y0)} ${fmt(x1)} ${fmt(y0 + rad)}`,
    `L ${fmt(x1)} ${fmt(y1 - rad)}`,
    `Q ${fmt(x1)} ${fmt(y1)} ${fmt(x1 - rad)} ${fmt(y1)}`,
    `L ${fmt(x0 + rad)} ${fmt(y1)}`,
    `Q ${fmt(x0)} ${fmt(y1)} ${fmt(x0)} ${fmt(y1 - rad)}`,
    `L ${fmt(x0)} ${fmt(y0 + rad)}`,
    `Q ${fmt(x0)} ${fmt(y0)} ${fmt(x0 + rad)} ${fmt(y0)}`,
    'Z',
  ].join(' ');
}

function rotatedRectPath(
  cx: number,
  cy: number,
  length: number,
  thickness: number,
  angleDeg: number,
): string {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const hl = length / 2;
  const ht = thickness / 2;

  const corners: Point2D[] = [
    { x: -hl, y: -ht },
    { x: hl, y: -ht },
    { x: hl, y: ht },
    { x: -hl, y: ht },
  ].map((p) => ({
    x: clampX(cx + p.x * cos - p.y * sin),
    y: clampY(cy + p.x * sin + p.y * cos),
  }));

  return `M ${fmt(corners[0].x)} ${fmt(corners[0].y)} L ${fmt(corners[1].x)} ${fmt(corners[1].y)} L ${fmt(corners[2].x)} ${fmt(corners[2].y)} L ${fmt(corners[3].x)} ${fmt(corners[3].y)} Z`;
}

export function buildStageGridLines(): SvgLineElementSpec[] {
  const lines: SvgLineElementSpec[] = [];
  const xs = [30, 60, 90, 120, 150, 180, 210];
  const ys = [32, 64, 96, 128, 160];

  for (const x of xs) {
    lines.push({
      kind: 'line',
      key: `grid-v-${x}`,
      x1: x,
      y1: 12,
      x2: x,
      y2: FLOOR_Y,
      stroke: '#161618',
      strokeWidth: 0.75,
    });
  }
  for (const y of ys) {
    lines.push({
      kind: 'line',
      key: `grid-h-${y}`,
      x1: 12,
      y1: y,
      x2: 228,
      y2: y,
      stroke: '#161618',
      strokeWidth: 0.75,
    });
  }
  lines.push({
    kind: 'line',
    key: 'grid-floor-baseline',
    x1: 12,
    y1: FLOOR_Y,
    x2: 228,
    y2: FLOOR_Y,
    stroke: '#2c2c2e',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
  });
  return lines;
}

export function buildTrajectoryArrow(
  key: string,
  from: Point2D,
  to: Point2D,
  curveCtrl?: Point2D,
): SvgPathElementSpec[] {
  const p0 = { x: clampX(from.x), y: clampY(from.y) };
  const p1 = { x: clampX(to.x), y: clampY(to.y) };
  const ctrl = curveCtrl
    ? { x: clampX(curveCtrl.x), y: clampY(curveCtrl.y) }
    : undefined;

  const ref = ctrl ?? p0;
  const dx = p1.x - ref.x;
  const dy = p1.y - ref.y;
  const len = Math.hypot(dx, dy);

  const shaftD = ctrl
    ? `M ${fmt(p0.x)} ${fmt(p0.y)} Q ${fmt(ctrl.x)} ${fmt(ctrl.y)} ${fmt(p1.x)} ${fmt(p1.y)}`
    : `M ${fmt(p0.x)} ${fmt(p0.y)} L ${fmt(p1.x)} ${fmt(p1.y)}`;

  const paths: SvgPathElementSpec[] = [
    {
      kind: 'path',
      key: `${key}-shaft`,
      d: shaftD,
      fill: 'none',
      stroke: ACCENT_CYAN,
      strokeWidth: 1.6,
      strokeDasharray: '4 3',
      strokeLinecap: 'round',
      opacity: 0.85,
    },
  ];

  if (Number.isFinite(len) && len >= 2) {
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const headLen = 5.5;
    const headHalfW = 3.2;
    const leftX = clampX(p1.x - ux * headLen + nx * headHalfW);
    const leftY = clampY(p1.y - uy * headLen + ny * headHalfW);
    const rightX = clampX(p1.x - ux * headLen - nx * headHalfW);
    const rightY = clampY(p1.y - uy * headLen - ny * headHalfW);

    paths.push({
      kind: 'path',
      key: `${key}-head`,
      d: `M ${fmt(leftX)} ${fmt(leftY)} L ${fmt(p1.x)} ${fmt(p1.y)} L ${fmt(rightX)} ${fmt(rightY)}`,
      fill: 'none',
      stroke: ACCENT_CYAN,
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      opacity: 0.95,
    });
  }

  return paths;
}

export function buildFloorMatRig(
  xStart = 44,
  xEnd = 196,
): EquipmentElement[] {
  return [
    {
      kind: 'path',
      key: 'floor-mat',
      d: rectPath(xStart, FLOOR_Y - 4, xEnd - xStart, 4, 1.5),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1,
    },
  ];
}

export function buildBenchRig(options: {
  angleDeg?: number;
  centerX?: number;
  seatY?: number;
  facingRight?: boolean;
}): EquipmentElement[] {
  const angleDeg = options.angleDeg ?? 0;
  const cx = options.centerX ?? 116;
  const seatY = options.seatY ?? 148;
  const dir = options.facingRight === false ? -1 : 1;

  // Flat (0°), Incline (+30°), Decline (-15°), Seated (+75°)
  const clampedAngle = Math.max(-25, Math.min(82, angleDeg));

  if (Math.abs(clampedAngle) < 5) {
    return [
      {
        kind: 'line',
        key: 'bench-leg-left',
        x1: clampX(cx - 34),
        y1: clampY(seatY + 6),
        x2: clampX(cx - 38),
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
        strokeLinecap: 'round',
      },
      {
        kind: 'line',
        key: 'bench-leg-right',
        x1: clampX(cx + 34),
        y1: clampY(seatY + 6),
        x2: clampX(cx + 38),
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
        strokeLinecap: 'round',
      },
      {
        kind: 'line',
        key: 'bench-rail',
        x1: clampX(cx - 38),
        y1: clampY(seatY + 8),
        x2: clampX(cx + 38),
        y2: clampY(seatY + 8),
        stroke: STEEL_LIGHT,
        strokeWidth: 2.5,
      },
      {
        kind: 'path',
        key: 'bench-pad-flat',
        d: rectPath(cx - 48, seatY, 96, 8, 3),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
    ];
  }

  // Hinge at cx + dir*6, seatY
  const hingeX = cx + dir * 4;
  const hingeY = seatY;
  const backLen = 50;
  // dir = 1 means torso head is left (-dir), facing right; so backrest goes up-left (-dir)
  const rad = (clampedAngle * Math.PI) / 180;
  const backMidX = hingeX - dir * Math.cos(rad) * (backLen / 2);
  const backMidY = hingeY - Math.sin(rad) * (backLen / 2);
  const visualAngle = dir === 1 ? clampedAngle : -clampedAngle;

  return [
    {
      kind: 'line',
      key: 'bench-post-front',
      x1: clampX(hingeX + dir * 24),
      y1: clampY(seatY + 6),
      x2: clampX(hingeX + dir * 28),
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
      strokeLinecap: 'round',
    },
    {
      kind: 'line',
      key: 'bench-post-rear',
      x1: clampX(hingeX - dir * 18),
      y1: clampY(seatY + 6),
      x2: clampX(hingeX - dir * 24),
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
      strokeLinecap: 'round',
    },
    {
      kind: 'line',
      key: 'bench-strut',
      x1: clampX(hingeX - dir * 18),
      y1: clampY(seatY + 12),
      x2: clampX(backMidX),
      y2: clampY(backMidY + 3),
      stroke: STEEL_LIGHT,
      strokeWidth: 2.5,
    },
    {
      kind: 'path',
      key: 'bench-seat-pad',
      d: rectPath(hingeX + (dir === 1 ? 2 : -30), seatY, 28, 8, 2.5),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'bench-back-pad',
      d: rotatedRectPath(backMidX, backMidY, backLen, 8, visualAngle),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
  ];
}

export function buildPreacherPadRig(
  padTop: Point2D,
  facingRight = true,
): EquipmentElement[] {
  const dir = facingRight ? 1 : -1;
  const cx = clampX(padTop.x);
  const cy = clampY(padTop.y);
  return [
    {
      kind: 'line',
      key: 'preacher-post',
      x1: cx,
      y1: cy + 8,
      x2: clampX(cx + dir * 4),
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
    },
    {
      kind: 'line',
      key: 'preacher-seat-post',
      x1: clampX(cx - dir * 26),
      y1: 152,
      x2: clampX(cx - dir * 28),
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
    },
    {
      kind: 'path',
      key: 'preacher-seat',
      d: rectPath(cx - dir * 26 - 12, 146, 24, 7, 2),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'preacher-arm-pad',
      d: rotatedRectPath(cx, cy, 30, 8, dir === 1 ? -48 : 48),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
  ];
}

export function buildBarbellRig(
  wrist: Point2D,
  options?: { ezBar?: boolean; plateRadius?: number; sideView?: boolean },
): EquipmentElement[] {
  const w = { x: clampX(wrist.x), y: clampY(wrist.y) };
  const r = options?.plateRadius ?? 11;
  const sideView = options?.sideView ?? true;

  if (sideView) {
    return [
      {
        kind: 'circle',
        key: 'barbell-plate-outer',
        cx: w.x,
        cy: w.y,
        r,
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 2,
      },
      {
        kind: 'circle',
        key: 'barbell-plate-hub',
        cx: w.x,
        cy: w.y,
        r: Math.max(3, r * 0.32),
        fill: STEEL_LIGHT,
        stroke: BAR_METAL,
        strokeWidth: 1,
      },
    ];
  }

  const halfSpan = 28;
  const barPath = options?.ezBar
    ? `M ${fmt(clampX(w.x - halfSpan))} ${fmt(w.y)} L ${fmt(clampX(w.x - 10))} ${fmt(w.y)} L ${fmt(clampX(w.x - 4))} ${fmt(clampY(w.y - 3))} L ${fmt(clampX(w.x + 4))} ${fmt(clampY(w.y - 3))} L ${fmt(clampX(w.x + 10))} ${fmt(w.y)} L ${fmt(clampX(w.x + halfSpan))} ${fmt(w.y)}`
    : `M ${fmt(clampX(w.x - halfSpan))} ${fmt(w.y)} L ${fmt(clampX(w.x + halfSpan))} ${fmt(w.y)}`;

  return [
    {
      kind: 'path',
      key: 'barbell-shaft',
      d: barPath,
      fill: 'none',
      stroke: BAR_METAL,
      strokeWidth: 2.4,
      strokeLinecap: 'round',
    },
    {
      kind: 'path',
      key: 'barbell-plate-l',
      d: rectPath(w.x - halfSpan - 3, w.y - r, 5, r * 2, 1.5),
      fill: PAD_FILL,
      stroke: PLATE_BLUE,
      strokeWidth: 1.5,
    },
    {
      kind: 'path',
      key: 'barbell-plate-r',
      d: rectPath(w.x + halfSpan - 2, w.y - r, 5, r * 2, 1.5),
      fill: PAD_FILL,
      stroke: PLATE_BLUE,
      strokeWidth: 1.5,
    },
  ];
}

export function buildDumbbellRig(
  wrist: Point2D,
  keyPrefix = 'db',
  angleDeg = 0,
): EquipmentElement[] {
  const w = { x: clampX(wrist.x), y: clampY(wrist.y) };
  const rad = (angleDeg * Math.PI) / 180;
  const dx = Math.cos(rad) * 7;
  const dy = Math.sin(rad) * 7;

  return [
    {
      kind: 'line',
      key: `${keyPrefix}-handle`,
      x1: clampX(w.x - dx),
      y1: clampY(w.y - dy),
      x2: clampX(w.x + dx),
      y2: clampY(w.y + dy),
      stroke: BAR_METAL,
      strokeWidth: 2.2,
      strokeLinecap: 'round',
    },
    {
      kind: 'path',
      key: `${keyPrefix}-bell-a`,
      d: rotatedRectPath(w.x - dx, w.y - dy, 4.5, 9.5, angleDeg),
      fill: STEEL_DARK,
      stroke: PLATE_BLUE,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: `${keyPrefix}-bell-b`,
      d: rotatedRectPath(w.x + dx, w.y + dy, 4.5, 9.5, angleDeg),
      fill: STEEL_DARK,
      stroke: PLATE_BLUE,
      strokeWidth: 1.2,
    },
  ];
}

export function buildCableTowerRig(options: {
  towerX: number;
  origin: 'low' | 'mid' | 'high';
  attachTarget: Point2D;
  attachment?: 'handle' | 'rope' | 'bar';
}): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const tx = clampX(options.towerX);
  const pulleyY =
    options.origin === 'high' ? 32 : options.origin === 'mid' ? 102 : 174;
  const target = {
    x: clampX(options.attachTarget.x),
    y: clampY(options.attachTarget.y),
  };

  const back: EquipmentElement[] = [
    {
      kind: 'line',
      key: 'cable-tower-upright',
      x1: tx,
      y1: 22,
      x2: tx,
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4.5,
      strokeLinecap: 'round',
    },
    {
      kind: 'path',
      key: 'cable-weight-stack',
      d: rectPath(tx > 120 ? tx + 4 : tx - 16, 118, 12, 66, 2),
      fill: PAD_FILL,
      stroke: STEEL_LIGHT,
      strokeWidth: 1.2,
    },
    {
      kind: 'line',
      key: 'cable-base-foot',
      x1: clampX(tx - 14),
      y1: FLOOR_Y,
      x2: clampX(tx + 14),
      y2: FLOOR_Y,
      stroke: STEEL_LIGHT,
      strokeWidth: 3,
      strokeLinecap: 'round',
    },
    {
      kind: 'circle',
      key: 'cable-pulley',
      cx: tx,
      cy: pulleyY,
      r: 4.2,
      fill: STEEL_LIGHT,
      stroke: BAR_METAL,
      strokeWidth: 1.2,
    },
  ];

  const front: EquipmentElement[] = [
    {
      kind: 'line',
      key: 'cable-live-line',
      x1: tx,
      y1: pulleyY,
      x2: target.x,
      y2: target.y,
      stroke: BAR_METAL,
      strokeWidth: 1.4,
    },
  ];

  if (options.attachment === 'rope') {
    front.push({
      kind: 'path',
      key: 'cable-rope-ends',
      d: `M ${fmt(clampX(target.x - 4))} ${fmt(clampY(target.y + 4))} L ${fmt(target.x)} ${fmt(target.y)} L ${fmt(clampX(target.x + 4))} ${fmt(clampY(target.y + 4))}`,
      fill: 'none',
      stroke: ACCENT_CYAN,
      strokeWidth: 2.2,
      strokeLinecap: 'round',
    });
  } else if (options.attachment === 'bar') {
    front.push({
      kind: 'line',
      key: 'cable-bar-handle',
      x1: clampX(target.x - 8),
      y1: target.y,
      x2: clampX(target.x + 8),
      y2: target.y,
      stroke: BAR_METAL,
      strokeWidth: 2.4,
      strokeLinecap: 'round',
    });
  } else {
    front.push({
      kind: 'circle',
      key: 'cable-d-handle',
      cx: target.x,
      cy: target.y,
      r: 3.2,
      fill: 'none',
      stroke: ACCENT_CYAN,
      strokeWidth: 1.6,
    });
  }

  return { back, front };
}

export function buildSmithRig(
  wrist: Point2D,
  centerX = 116,
): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const w = { x: clampX(wrist.x), y: clampY(wrist.y) };
  const railX = clampX(centerX);
  const back: EquipmentElement[] = [
    {
      kind: 'line',
      key: 'smith-rail-back',
      x1: clampX(railX - 24),
      y1: 24,
      x2: clampX(railX - 24),
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 3.2,
    },
    {
      kind: 'line',
      key: 'smith-rail-front',
      x1: clampX(railX + 24),
      y1: 24,
      x2: clampX(railX + 24),
      y2: FLOOR_Y,
      stroke: STEEL_LIGHT,
      strokeWidth: 2.2,
    },
    {
      kind: 'line',
      key: 'smith-top-crossbar',
      x1: clampX(railX - 28),
      y1: 24,
      x2: clampX(railX + 28),
      y2: 24,
      stroke: STEEL_DARK,
      strokeWidth: 3.5,
      strokeLinecap: 'round',
    },
  ];
  const front: EquipmentElement[] = [
    {
      kind: 'line',
      key: 'smith-guide-carriage',
      x1: clampX(w.x - 2),
      y1: 28,
      x2: clampX(w.x - 2),
      y2: FLOOR_Y,
      stroke: STEEL_LIGHT,
      strokeWidth: 1.2,
      strokeDasharray: '3 3',
    },
    ...buildBarbellRig(w, { plateRadius: 10, sideView: true }),
  ];
  return { back, front };
}

export function buildSquatRackRig(
  uprightX = 96,
  barCenter?: Point2D,
): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const ux = clampX(uprightX);
  const back: EquipmentElement[] = [
    {
      kind: 'line',
      key: 'rack-upright-l',
      x1: ux,
      y1: 26,
      x2: ux,
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 3.8,
    },
    {
      kind: 'line',
      key: 'rack-safety-spot',
      x1: ux,
      y1: 128,
      x2: clampX(ux + 28),
      y2: 128,
      stroke: STEEL_LIGHT,
      strokeWidth: 2.5,
      strokeLinecap: 'round',
    },
  ];
  const front: EquipmentElement[] = barCenter
    ? buildBarbellRig(barCenter, { plateRadius: 11, sideView: true })
    : [];
  return { back, front };
}

export function buildPullupFrameRig(barPoint: Point2D): {
  back: EquipmentElement[];
  front: EquipmentElement[];
} {
  const bp = { x: clampX(barPoint.x), y: clampY(barPoint.y) };
  return {
    back: [
      {
        kind: 'line',
        key: 'pullup-post-l',
        x1: clampX(bp.x - 38),
        y1: clampY(bp.y - 4),
        x2: clampX(bp.x - 42),
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'line',
        key: 'pullup-post-r',
        x1: clampX(bp.x + 38),
        y1: clampY(bp.y - 4),
        x2: clampX(bp.x + 42),
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'line',
        key: 'pullup-crossbar',
        x1: clampX(bp.x - 40),
        y1: bp.y,
        x2: clampX(bp.x + 40),
        y2: bp.y,
        stroke: BAR_METAL,
        strokeWidth: 3,
        strokeLinecap: 'round',
      },
    ],
    front: [],
  };
}

export function buildLatPulldownRig(options: {
  wrist: Point2D;
  seatY?: number;
  centerX?: number;
}): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const w = { x: clampX(options.wrist.x), y: clampY(options.wrist.y) };
  const cx = clampX(options.centerX ?? 118);
  const seatY = clampY(options.seatY ?? 148);
  const pulleyX = clampX(cx + 8);
  const pulleyY = 24;

  return {
    back: [
      {
        kind: 'line',
        key: 'lat-tower-upright',
        x1: clampX(cx + 38),
        y1: pulleyY,
        x2: clampX(cx + 38),
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4.5,
      },
      {
        kind: 'line',
        key: 'lat-top-boom',
        x1: pulleyX,
        y1: pulleyY,
        x2: clampX(cx + 38),
        y2: pulleyY,
        stroke: STEEL_DARK,
        strokeWidth: 3.5,
      },
      {
        kind: 'circle',
        key: 'lat-pulley-wheel',
        cx: pulleyX,
        cy: pulleyY,
        r: 4,
        fill: STEEL_LIGHT,
        stroke: BAR_METAL,
        strokeWidth: 1.2,
      },
      {
        kind: 'line',
        key: 'lat-seat-post',
        x1: cx,
        y1: clampY(seatY + 6),
        x2: cx,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 3.8,
      },
      {
        kind: 'path',
        key: 'lat-seat-pad',
        d: rectPath(cx - 14, seatY, 28, 7, 2),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
    ],
    front: [
      {
        kind: 'path',
        key: 'lat-thigh-roller',
        d: rectPath(cx + 2, seatY - 22, 14, 7, 3),
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 1.2,
      },
      {
        kind: 'line',
        key: 'lat-cable',
        x1: pulleyX,
        y1: pulleyY,
        x2: w.x,
        y2: w.y,
        stroke: BAR_METAL,
        strokeWidth: 1.4,
      },
      {
        kind: 'line',
        key: 'lat-bar',
        x1: clampX(w.x - 12),
        y1: w.y,
        x2: clampX(w.x + 12),
        y2: w.y,
        stroke: BAR_METAL,
        strokeWidth: 2.6,
        strokeLinecap: 'round',
      },
    ],
  };
}

export function buildDipBarsRig(wrist: Point2D): {
  back: EquipmentElement[];
  front: EquipmentElement[];
} {
  const w = { x: clampX(wrist.x), y: clampY(wrist.y) };
  return {
    back: [
      {
        kind: 'line',
        key: 'dip-stanchion-back',
        x1: clampX(w.x - 14),
        y1: clampY(w.y - 2),
        x2: clampX(w.x - 18),
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
    ],
    front: [
      {
        kind: 'line',
        key: 'dip-stanchion-front',
        x1: clampX(w.x + 14),
        y1: clampY(w.y - 2),
        x2: clampX(w.x + 18),
        y2: FLOOR_Y,
        stroke: STEEL_LIGHT,
        strokeWidth: 3.2,
      },
      {
        kind: 'line',
        key: 'dip-rail',
        x1: clampX(w.x - 20),
        y1: w.y,
        x2: clampX(w.x + 20),
        y2: w.y,
        stroke: BAR_METAL,
        strokeWidth: 3.2,
        strokeLinecap: 'round',
      },
    ],
  };
}

export function buildHyperextensionRig(hipPad: Point2D): EquipmentElement[] {
  const p = { x: clampX(hipPad.x), y: clampY(hipPad.y) };
  return [
    {
      kind: 'line',
      key: 'hyper-frame-base',
      x1: clampX(p.x - 34),
      y1: FLOOR_Y,
      x2: clampX(p.x + 28),
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 3.5,
    },
    {
      kind: 'line',
      key: 'hyper-frame-diagonal',
      x1: clampX(p.x - 28),
      y1: FLOOR_Y,
      x2: p.x,
      y2: p.y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
    },
    {
      kind: 'line',
      key: 'hyper-frame-support',
      x1: clampX(p.x + 18),
      y1: FLOOR_Y,
      x2: p.x,
      y2: p.y,
      stroke: STEEL_LIGHT,
      strokeWidth: 3,
    },
    {
      kind: 'path',
      key: 'hyper-pad',
      d: rotatedRectPath(p.x, p.y, 22, 9, -35),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
  ];
}

export function buildReverseHyperRig(): EquipmentElement[] {
  return [
    {
      kind: 'line',
      key: 'revhyper-leg-l',
      x1: 68,
      y1: 112,
      x2: 68,
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
    },
    {
      kind: 'line',
      key: 'revhyper-leg-r',
      x1: 132,
      y1: 112,
      x2: 132,
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
    },
    {
      kind: 'path',
      key: 'revhyper-table-pad',
      d: rectPath(62, 104, 76, 10, 3),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
  ];
}

export function buildSeatedMachineRig(options: {
  variant:
    | 'chest_press'
    | 'pec_deck'
    | 'shoulder_press'
    | 'row'
    | 'ab_crunch'
    | 'torso_rotation';
  wrist: Point2D;
  chestPadX?: number;
}): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const w = { x: clampX(options.wrist.x), y: clampY(options.wrist.y) };
  const back: EquipmentElement[] = [
    {
      kind: 'line',
      key: 'machine-frame-upright',
      x1: 72,
      y1: 42,
      x2: 72,
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4.5,
    },
    {
      kind: 'path',
      key: 'machine-weight-stack',
      d: rectPath(48, 92, 16, 86, 2),
      fill: PAD_FILL,
      stroke: STEEL_LIGHT,
      strokeWidth: 1.2,
    },
    {
      kind: 'line',
      key: 'machine-seat-post',
      x1: 112,
      y1: 148,
      x2: 112,
      y2: FLOOR_Y,
      stroke: STEEL_DARK,
      strokeWidth: 4,
    },
    {
      kind: 'path',
      key: 'machine-seat-pad',
      d: rectPath(96, 142, 32, 8, 2.5),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
    {
      kind: 'path',
      key: 'machine-back-pad',
      d: rectPath(90, 82, 9, 58, 3),
      fill: PAD_FILL,
      stroke: PAD_TRIM,
      strokeWidth: 1.2,
    },
  ];

  if (options.variant === 'row' && options.chestPadX) {
    back.push({
      kind: 'path',
      key: 'machine-chest-pad',
      d: rectPath(options.chestPadX, 88, 9, 32, 3),
      fill: PAD_FILL,
      stroke: PLATE_BLUE,
      strokeWidth: 1.2,
    });
  }

  const pivotX = options.variant === 'shoulder_press' ? 84 : 88;
  const pivotY = options.variant === 'shoulder_press' ? 46 : 74;

  const front: EquipmentElement[] = [
    {
      kind: 'line',
      key: 'machine-lever-arm',
      x1: pivotX,
      y1: pivotY,
      x2: w.x,
      y2: w.y,
      stroke: STEEL_LIGHT,
      strokeWidth: 3,
      strokeLinecap: 'round',
    },
    {
      kind: 'circle',
      key: 'machine-pivot',
      cx: pivotX,
      cy: pivotY,
      r: 3.5,
      fill: PLATE_BLUE,
    },
    {
      kind: 'circle',
      key: 'machine-handle-grip',
      cx: w.x,
      cy: w.y,
      r: 3.4,
      fill: BAR_METAL,
      stroke: ACCENT_CYAN,
      strokeWidth: 1.2,
    },
  ];

  return { back, front };
}

export function buildLegPress45Rig(
  foot: Point2D,
): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const f = { x: clampX(foot.x), y: clampY(foot.y) };
  return {
    back: [
      {
        kind: 'line',
        key: 'legpress-rail',
        x1: 72,
        y1: 162,
        x2: 196,
        y2: 52,
        stroke: STEEL_DARK,
        strokeWidth: 4.5,
        strokeLinecap: 'round',
      },
      {
        kind: 'line',
        key: 'legpress-rear-leg',
        x1: 176,
        y1: 70,
        x2: 176,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'line',
        key: 'legpress-front-leg',
        x1: 82,
        y1: 158,
        x2: 82,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'path',
        key: 'legpress-backrest',
        d: rotatedRectPath(64, 126, 48, 9, 48),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
      {
        kind: 'path',
        key: 'legpress-seat',
        d: rectPath(74, 148, 28, 8, 2),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
    ],
    front: [
      {
        kind: 'path',
        key: 'legpress-sled-plate',
        d: rotatedRectPath(f.x + 6, f.y - 6, 36, 8, -45),
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 1.6,
      },
      {
        kind: 'circle',
        key: 'legpress-weight-horn',
        cx: clampX(f.x + 16),
        cy: clampY(f.y - 16),
        r: 7,
        fill: STEEL_DARK,
        stroke: PLATE_BLUE,
        strokeWidth: 1.4,
      },
    ],
  };
}

export function buildHackSquatRig(
  shoulder: Point2D,
): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const s = { x: clampX(shoulder.x), y: clampY(shoulder.y) };
  return {
    back: [
      {
        kind: 'line',
        key: 'hack-sled-rail',
        x1: 68,
        y1: 42,
        x2: 158,
        y2: 176,
        stroke: STEEL_DARK,
        strokeWidth: 4.5,
      },
      {
        kind: 'line',
        key: 'hack-upright',
        x1: 68,
        y1: 42,
        x2: 68,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'path',
        key: 'hack-footplate',
        d: rotatedRectPath(158, 178, 36, 7, -30),
        fill: STEEL_DARK,
        stroke: PLATE_BLUE,
        strokeWidth: 1.2,
      },
      {
        kind: 'path',
        key: 'hack-backpad',
        d: rotatedRectPath(s.x - 10, s.y + 18, 48, 9, 55),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
    ],
    front: [
      {
        kind: 'path',
        key: 'hack-shoulder-pad',
        d: rectPath(s.x - 8, s.y - 6, 16, 10, 3),
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 1.4,
      },
    ],
  };
}

export function buildKneeMachineRig(options: {
  mode: 'extension' | 'seated_curl' | 'lying_curl';
  ankle: Point2D;
}): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const a = { x: clampX(options.ankle.x), y: clampY(options.ankle.y) };
  if (options.mode === 'lying_curl') {
    return {
      back: [
        {
          kind: 'line',
          key: 'lcurl-leg-l',
          x1: 58,
          y1: 138,
          x2: 58,
          y2: FLOOR_Y,
          stroke: STEEL_DARK,
          strokeWidth: 4,
        },
        {
          kind: 'line',
          key: 'lcurl-leg-r',
          x1: 162,
          y1: 146,
          x2: 162,
          y2: FLOOR_Y,
          stroke: STEEL_DARK,
          strokeWidth: 4,
        },
        {
          kind: 'path',
          key: 'lcurl-pad-chest',
          d: rotatedRectPath(82, 128, 52, 9, 10),
          fill: PAD_FILL,
          stroke: PAD_TRIM,
          strokeWidth: 1.2,
        },
        {
          kind: 'path',
          key: 'lcurl-pad-thigh',
          d: rotatedRectPath(136, 134, 46, 9, -6),
          fill: PAD_FILL,
          stroke: PAD_TRIM,
          strokeWidth: 1.2,
        },
      ],
      front: [
        {
          kind: 'line',
          key: 'lcurl-lever',
          x1: 148,
          y1: 134,
          x2: a.x,
          y2: a.y,
          stroke: STEEL_LIGHT,
          strokeWidth: 2.8,
        },
        {
          kind: 'circle',
          key: 'lcurl-roller',
          cx: a.x,
          cy: a.y,
          r: 4.5,
          fill: PAD_FILL,
          stroke: PLATE_BLUE,
          strokeWidth: 1.5,
        },
      ],
    };
  }

  return {
    back: [
      {
        kind: 'line',
        key: 'knee-mach-upright',
        x1: 72,
        y1: 72,
        x2: 72,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4.2,
      },
      {
        kind: 'line',
        key: 'knee-mach-seat-post',
        x1: 112,
        y1: 140,
        x2: 112,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'path',
        key: 'knee-mach-seat',
        d: rectPath(92, 134, 38, 8, 2.5),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
      {
        kind: 'path',
        key: 'knee-mach-back',
        d: rectPath(84, 84, 9, 50, 3),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
    ],
    front: [
      {
        kind: 'line',
        key: 'knee-mach-arm',
        x1: 128,
        y1: 136,
        x2: a.x,
        y2: a.y,
        stroke: STEEL_LIGHT,
        strokeWidth: 2.8,
      },
      {
        kind: 'circle',
        key: 'knee-mach-roller',
        cx: a.x,
        cy: a.y,
        r: 4.5,
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 1.5,
      },
    ],
  };
}

export function buildHipThrustBenchRig(
  hip: Point2D,
): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const h = { x: clampX(hip.x), y: clampY(hip.y) };
  return {
    back: [
      {
        kind: 'path',
        key: 'hipthrust-bench',
        d: rectPath(52, 134, 36, 58, 3),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.4,
      },
    ],
    front: buildBarbellRig(h, { plateRadius: 12, sideView: true }),
  };
}

export function buildCalfRaiseRig(options: {
  mode: 'standing' | 'seated' | 'tibialis';
  shoulder?: Point2D;
  knee?: Point2D;
}): { back: EquipmentElement[]; front: EquipmentElement[] } {
  if (options.mode === 'seated' && options.knee) {
    const k = { x: clampX(options.knee.x), y: clampY(options.knee.y) };
    return {
      back: [
        {
          kind: 'line',
          key: 'scalf-seat-post',
          x1: 88,
          y1: 144,
          x2: 88,
          y2: FLOOR_Y,
          stroke: STEEL_DARK,
          strokeWidth: 4,
        },
        {
          kind: 'path',
          key: 'scalf-seat',
          d: rectPath(72, 138, 32, 8, 2),
          fill: PAD_FILL,
          stroke: PAD_TRIM,
          strokeWidth: 1.2,
        },
        {
          kind: 'path',
          key: 'scalf-foot-block',
          d: rectPath(122, FLOOR_Y - 10, 22, 10, 2),
          fill: STEEL_DARK,
          stroke: STEEL_LIGHT,
          strokeWidth: 1.2,
        },
      ],
      front: [
        {
          kind: 'line',
          key: 'scalf-lever',
          x1: 88,
          y1: 130,
          x2: k.x,
          y2: clampY(k.y - 6),
          stroke: STEEL_LIGHT,
          strokeWidth: 2.8,
        },
        {
          kind: 'path',
          key: 'scalf-knee-pad',
          d: rectPath(k.x - 10, k.y - 12, 20, 8, 2.5),
          fill: PAD_FILL,
          stroke: PLATE_BLUE,
          strokeWidth: 1.3,
        },
      ],
    };
  }

  const s = options.shoulder
    ? { x: clampX(options.shoulder.x), y: clampY(options.shoulder.y) }
    : { x: 118, y: 58 };

  return {
    back: [
      {
        kind: 'path',
        key: 'calf-step-block',
        d: rectPath(106, FLOOR_Y - 10, 32, 10, 2),
        fill: STEEL_DARK,
        stroke: PLATE_BLUE,
        strokeWidth: 1.2,
      },
      {
        kind: 'line',
        key: 'calf-frame-upright',
        x1: 86,
        y1: 36,
        x2: 86,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
    ],
    front:
      options.mode === 'tibialis'
        ? []
        : [
            {
              kind: 'path',
              key: 'calf-shoulder-pad',
              d: rectPath(s.x - 8, s.y - 8, 18, 9, 2.5),
              fill: PAD_FILL,
              stroke: PLATE_BLUE,
              strokeWidth: 1.2,
            },
          ],
  };
}

export function buildAbductorAdductorRig(
  knee: Point2D,
): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const k = { x: clampX(knee.x), y: clampY(knee.y) };
  return {
    back: [
      {
        kind: 'line',
        key: 'abd-frame-post',
        x1: 120,
        y1: 136,
        x2: 120,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4.5,
      },
      {
        kind: 'path',
        key: 'abd-seat',
        d: rectPath(102, 130, 36, 8, 2.5),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
      {
        kind: 'path',
        key: 'abd-backrest',
        d: rectPath(104, 86, 32, 42, 3),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
    ],
    front: [
      {
        kind: 'path',
        key: 'abd-knee-pad-r',
        d: rectPath(k.x - 5, k.y - 6, 10, 12, 3),
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 1.3,
      },
    ],
  };
}

export function buildTreadmillRig(incline = false): EquipmentElement[] {
  const angle = incline ? -12 : -2;
  return [
    {
      kind: 'path',
      key: 'treadmill-deck',
      d: rotatedRectPath(118, FLOOR_Y - 10, 114, 9, angle),
      fill: PAD_FILL,
      stroke: STEEL_LIGHT,
      strokeWidth: 1.4,
    },
    {
      kind: 'line',
      key: 'treadmill-console-post',
      x1: 168,
      y1: FLOOR_Y - 12,
      x2: 176,
      y2: 92,
      stroke: STEEL_DARK,
      strokeWidth: 4.5,
      strokeLinecap: 'round',
    },
    {
      kind: 'path',
      key: 'treadmill-console-head',
      d: rotatedRectPath(172, 90, 22, 8, -28),
      fill: PAD_FILL,
      stroke: PLATE_BLUE,
      strokeWidth: 1.3,
    },
  ];
}

export function buildCycleBikeRig(
  pedal: Point2D,
  wrist: Point2D,
): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const p = { x: clampX(pedal.x), y: clampY(pedal.y) };
  const w = { x: clampX(wrist.x), y: clampY(wrist.y) };
  return {
    back: [
      {
        kind: 'line',
        key: 'bike-base',
        x1: 72,
        y1: FLOOR_Y,
        x2: 168,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
        strokeLinecap: 'round',
      },
      {
        kind: 'circle',
        key: 'bike-flywheel',
        cx: 152,
        cy: 164,
        r: 22,
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 1.8,
      },
      {
        kind: 'line',
        key: 'bike-seat-post',
        x1: 92,
        y1: 122,
        x2: 102,
        y2: FLOOR_Y,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'path',
        key: 'bike-saddle',
        d: rectPath(82, 118, 22, 6, 3),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
      {
        kind: 'line',
        key: 'bike-stem',
        x1: 146,
        y1: 144,
        x2: w.x,
        y2: w.y,
        stroke: STEEL_DARK,
        strokeWidth: 3.8,
        strokeLinecap: 'round',
      },
    ],
    front: [
      {
        kind: 'line',
        key: 'bike-crank',
        x1: 120,
        y1: 164,
        x2: p.x,
        y2: p.y,
        stroke: BAR_METAL,
        strokeWidth: 2.2,
        strokeLinecap: 'round',
      },
      {
        kind: 'circle',
        key: 'bike-crank-hub',
        cx: 120,
        cy: 164,
        r: 4,
        fill: STEEL_LIGHT,
      },
    ],
  };
}

export function buildErgStationRig(options: {
  mode: 'rower' | 'skierg' | 'stairs' | 'sled' | 'ropes';
  wrist: Point2D;
  seat?: Point2D;
}): { back: EquipmentElement[]; front: EquipmentElement[] } {
  const w = { x: clampX(options.wrist.x), y: clampY(options.wrist.y) };

  if (options.mode === 'skierg') {
    return {
      back: [
        {
          kind: 'line',
          key: 'skierg-column',
          x1: 176,
          y1: 24,
          x2: 176,
          y2: FLOOR_Y,
          stroke: STEEL_DARK,
          strokeWidth: 5,
        },
        {
          kind: 'circle',
          key: 'skierg-flywheel',
          cx: 176,
          cy: 152,
          r: 18,
          fill: PAD_FILL,
          stroke: PLATE_BLUE,
          strokeWidth: 1.6,
        },
        {
          kind: 'circle',
          key: 'skierg-top-pulley',
          cx: 172,
          cy: 30,
          r: 4,
          fill: STEEL_LIGHT,
        },
      ],
      front: [
        {
          kind: 'line',
          key: 'skierg-cable',
          x1: 172,
          y1: 30,
          x2: w.x,
          y2: w.y,
          stroke: BAR_METAL,
          strokeWidth: 1.4,
        },
      ],
    };
  }

  if (options.mode === 'stairs') {
    return {
      back: [
        {
          kind: 'path',
          key: 'stairs-step-1',
          d: rectPath(84, 174, 48, 18, 2),
          fill: PAD_FILL,
          stroke: STEEL_LIGHT,
          strokeWidth: 1.2,
        },
        {
          kind: 'path',
          key: 'stairs-step-2',
          d: rectPath(106, 152, 48, 22, 2),
          fill: PAD_FILL,
          stroke: STEEL_LIGHT,
          strokeWidth: 1.2,
        },
        {
          kind: 'path',
          key: 'stairs-step-3',
          d: rectPath(128, 130, 48, 22, 2),
          fill: PAD_FILL,
          stroke: PLATE_BLUE,
          strokeWidth: 1.2,
        },
        {
          kind: 'line',
          key: 'stairs-handrail',
          x1: 102,
          y1: 132,
          x2: 164,
          y2: 88,
          stroke: BAR_METAL,
          strokeWidth: 2.5,
          strokeLinecap: 'round',
        },
      ],
      front: [],
    };
  }

  if (options.mode === 'sled') {
    return {
      back: [
        {
          kind: 'path',
          key: 'sled-ski',
          d: rectPath(136, FLOOR_Y - 7, 54, 7, 2),
          fill: STEEL_DARK,
          stroke: PLATE_BLUE,
          strokeWidth: 1.4,
        },
        {
          kind: 'line',
          key: 'sled-push-pole',
          x1: 146,
          y1: FLOOR_Y - 7,
          x2: 142,
          y2: 96,
          stroke: BAR_METAL,
          strokeWidth: 3.5,
          strokeLinecap: 'round',
        },
      ],
      front: [
        {
          kind: 'circle',
          key: 'sled-weight-stack',
          cx: 166,
          cy: FLOOR_Y - 18,
          r: 10,
          fill: PAD_FILL,
          stroke: PLATE_BLUE,
          strokeWidth: 1.6,
        },
      ],
    };
  }

  if (options.mode === 'ropes') {
    const waveY = clampY(w.y + 8);
    return {
      back: [
        {
          kind: 'circle',
          key: 'rope-anchor',
          cx: 212,
          cy: FLOOR_Y - 8,
          r: 5,
          fill: STEEL_LIGHT,
        },
      ],
      front: [
        {
          kind: 'path',
          key: 'rope-wave',
          d: `M ${fmt(w.x)} ${fmt(w.y)} Q ${fmt(clampX(w.x + 28))} ${fmt(clampY(waveY - 30))} ${fmt(clampX(w.x + 56))} ${fmt(clampY(FLOOR_Y - 24))} T 212 ${fmt(FLOOR_Y - 8)}`,
          fill: 'none',
          stroke: ACCENT_CYAN,
          strokeWidth: 2.4,
          strokeLinecap: 'round',
        },
      ],
    };
  }

  // Default: rower
  const seatX = clampX(options.seat?.x ?? 102);
  return {
    back: [
      {
        kind: 'line',
        key: 'rower-rail',
        x1: 54,
        y1: 170,
        x2: 172,
        y2: 170,
        stroke: STEEL_DARK,
        strokeWidth: 4,
      },
      {
        kind: 'circle',
        key: 'rower-flywheel',
        cx: 176,
        cy: 158,
        r: 18,
        fill: PAD_FILL,
        stroke: PLATE_BLUE,
        strokeWidth: 1.8,
      },
      {
        kind: 'path',
        key: 'rower-seat-carriage',
        d: rectPath(seatX - 10, 162, 20, 8, 2),
        fill: PAD_FILL,
        stroke: PAD_TRIM,
        strokeWidth: 1.2,
      },
    ],
    front: [
      {
        kind: 'line',
        key: 'rower-chain',
        x1: 162,
        y1: 146,
        x2: w.x,
        y2: w.y,
        stroke: BAR_METAL,
        strokeWidth: 1.4,
      },
      {
        kind: 'line',
        key: 'rower-handle',
        x1: w.x,
        y1: clampY(w.y - 6),
        x2: w.x,
        y2: clampY(w.y + 6),
        stroke: ACCENT_CYAN,
        strokeWidth: 2.4,
        strokeLinecap: 'round',
      },
    ],
  };
}

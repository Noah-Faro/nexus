import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import {
  buildExerciseScene,
  FORM_STAGE_VIEW_BOX,
  type ArchetypeVariantParams,
  type BodyMuscleZoneId,
  type MovementArchetypeId,
  type SvgCircleElementSpec,
  type SvgLineElementSpec,
  type SvgPathElementSpec,
} from '../../formGuide';
import { useReducedMotion } from '../recovery/useReducedMotion';

export interface KinematicFigureCanvasProps {
  archetype: MovementArchetypeId;
  params?: ArchetypeVariantParams;
  primaryZones: readonly BodyMuscleZoneId[];
  secondaryZones: readonly BodyMuscleZoneId[];
  isPlaying: boolean;
  scrubPhase: number;
  onPhaseLabelChange?: (label: 'Setup' | 'Transition' | 'Peak') => void;
}

type RenderableSvgElement =
  | SvgPathElementSpec
  | SvgCircleElementSpec
  | SvgLineElementSpec;

const CYCLE_DURATION_MS = 2800;
const FRAME_INTERVAL_MS = 42;

function renderSvgElement(el: RenderableSvgElement): React.ReactElement {
  if (el.kind === 'path') {
    return (
      <Path
        key={el.key}
        d={el.d}
        fill={el.fill ?? 'none'}
        stroke={el.stroke}
        strokeWidth={el.strokeWidth}
        strokeDasharray={el.strokeDasharray}
        strokeLinecap={el.strokeLinecap}
        strokeLinejoin={el.strokeLinejoin}
        opacity={el.opacity}
      />
    );
  }
  if (el.kind === 'circle') {
    return (
      <Circle
        key={el.key}
        cx={el.cx}
        cy={el.cy}
        r={el.r}
        fill={el.fill ?? 'none'}
        stroke={el.stroke}
        strokeWidth={el.strokeWidth}
        opacity={el.opacity}
      />
    );
  }
  return (
    <Line
      key={el.key}
      x1={el.x1}
      y1={el.y1}
      x2={el.x2}
      y2={el.y2}
      stroke={el.stroke}
      strokeWidth={el.strokeWidth}
      strokeDasharray={el.strokeDasharray}
      strokeLinecap={el.strokeLinecap}
      opacity={el.opacity}
    />
  );
}

function KinematicFigureCanvasBase({
  archetype,
  params,
  primaryZones,
  secondaryZones,
  isPlaying,
  scrubPhase,
  onPhaseLabelChange,
}: KinematicFigureCanvasProps) {
  const reducedMotion = useReducedMotion();
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);
  const [animatedPhase, setAnimatedPhase] = useState<number>(scrubPhase);
  const scrubPhaseRef = useRef(scrubPhase);
  const lastReportedLabelRef = useRef<'Setup' | 'Transition' | 'Peak' | null>(null);
  scrubPhaseRef.current = scrubPhase;

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      setAppState(nextState);
    });
    return () => {
      subscription.remove();
    };
  }, []);

  const shouldAnimate = isPlaying && !reducedMotion && appState === 'active';

  useEffect(() => {
    if (!shouldAnimate) {
      setAnimatedPhase(scrubPhase);
      return;
    }

    const clamped = Math.max(0, Math.min(1, scrubPhaseRef.current));
    const initialAngle = Math.acos(1 - 2 * clamped);
    const initialElapsed = (initialAngle / (2 * Math.PI)) * CYCLE_DURATION_MS;
    const startMs = Date.now() - initialElapsed;

    const timer = setInterval(() => {
      const elapsed = Date.now() - startMs;
      const nextPhase =
        0.5 - 0.5 * Math.cos((elapsed * 2 * Math.PI) / CYCLE_DURATION_MS);
      setAnimatedPhase(nextPhase);
    }, FRAME_INTERVAL_MS);

    return () => {
      clearInterval(timer);
    };
  }, [shouldAnimate, scrubPhase]);

  const effectivePhase = shouldAnimate ? animatedPhase : scrubPhase;

  const scene = useMemo(
    () =>
      buildExerciseScene({
        archetype,
        params,
        phase: effectivePhase,
        primaryZones,
        secondaryZones,
      }),
    [archetype, params, effectivePhase, primaryZones, secondaryZones],
  );

  useEffect(() => {
    if (!onPhaseLabelChange) return;
    if (lastReportedLabelRef.current !== scene.phaseLabel) {
      lastReportedLabelRef.current = scene.phaseLabel;
      onPhaseLabelChange(scene.phaseLabel);
    }
  }, [onPhaseLabelChange, scene.phaseLabel]);

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={FORM_STAGE_VIEW_BOX}
      preserveAspectRatio="xMidYMid meet"
      accessible={false}
    >
      {scene.gridLines.map(renderSvgElement)}
      {scene.equipmentBack.map(renderSvgElement)}
      {scene.bodyPaths.map(renderSvgElement)}
      {scene.muscleGlowPaths.map(renderSvgElement)}
      {scene.equipmentFront.map(renderSvgElement)}
      {scene.trajectoryPaths.map(renderSvgElement)}
    </Svg>
  );
}

const KinematicFigureCanvas = React.memo(KinematicFigureCanvasBase);
export default KinematicFigureCanvas;

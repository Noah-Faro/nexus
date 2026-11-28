import React, { useMemo } from 'react';
import Svg, { G, Path } from 'react-native-svg';
import {
  anatomyRegionDisplayByKey,
  backPaths,
  frontPaths,
  FRONT_ANATOMY_VIEW_BOX,
  resolveDirectPathUnitId,
  type AnatomySide,
} from '../../recovery/anatomy';
import { theme } from '../../theme';

export interface ExerciseMuscleHighlightMapProps {
  view: 'front' | 'back';
  primaryUnitIds: readonly string[];
  secondaryUnitIds: readonly string[];
  stabilizerUnitIds: readonly string[];
}

function ExerciseMuscleHighlightMapBase({
  view,
  primaryUnitIds,
  secondaryUnitIds,
  stabilizerUnitIds,
}: ExerciseMuscleHighlightMapProps) {
  const sourceTransform =
    view === 'back' ? 'translate(-724 0)' : 'translate(0 0)';

  const primarySet = useMemo(() => new Set(primaryUnitIds), [primaryUnitIds]);
  const secondarySet = useMemo(
    () => new Set(secondaryUnitIds),
    [secondaryUnitIds],
  );
  const stabilizerSet = useMemo(
    () => new Set(stabilizerUnitIds),
    [stabilizerUnitIds],
  );

  const rendered = useMemo(() => {
    const paths = view === 'front' ? frontPaths : backPaths;
    return paths.flatMap((group) => {
      const region = anatomyRegionDisplayByKey.get(`${view}:${group.slug}`);
      return (['common', 'left', 'right'] as const).flatMap((side) => {
        const sidePaths = group.path[side] ?? [];
        return sidePaths.map((pathData, pathIndex) => {
          const directUnitId = resolveDirectPathUnitId(
            view,
            group.slug,
            side as AnatomySide,
            pathIndex,
          );
          const sharedIds =
            region?.treatment === 'shared' ? region.unitIds ?? [] : [];
          const candidateIds: readonly string[] = directUnitId
            ? [directUnitId]
            : sharedIds;

          let fill = theme.colors.surfaceSecondary;
          let opacity = 0.42;
          let strokeWidth = 1.2;

          if (candidateIds.some((unitId) => primarySet.has(unitId))) {
            fill = theme.colors.accentCyan;
            opacity = 1;
            strokeWidth = 1.5;
          } else if (candidateIds.some((unitId) => secondarySet.has(unitId))) {
            fill = theme.colors.accentAmber;
            opacity = 0.92;
            strokeWidth = 1.5;
          } else if (candidateIds.some((unitId) => stabilizerSet.has(unitId))) {
            fill = theme.colors.accentPurple;
            opacity = 0.78;
            strokeWidth = 1.5;
          } else if (
            region?.treatment === 'structural' ||
            region?.treatment === 'unavailable'
          ) {
            fill = '#262629';
            opacity = 0.6;
          }

          return (
            <Path
              key={`${view}:${group.slug}:${side}:${pathIndex}`}
              d={pathData}
              fill={fill}
              stroke={theme.colors.background}
              strokeWidth={strokeWidth}
              opacity={opacity}
            />
          );
        });
      });
    });
  }, [primarySet, secondarySet, stabilizerSet, view]);

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={FRONT_ANATOMY_VIEW_BOX}
      preserveAspectRatio="xMidYMid meet"
      accessibilityLabel={`${view === 'front' ? 'Front' : 'Back'} muscle highlight map`}
    >
      <G key={view} transform={sourceTransform}>
        {rendered}
      </G>
    </Svg>
  );
}

const ExerciseMuscleHighlightMap = React.memo(ExerciseMuscleHighlightMapBase);
export default ExerciseMuscleHighlightMap;

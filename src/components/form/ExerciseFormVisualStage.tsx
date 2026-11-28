import React, { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Eye, Pause, Play } from 'lucide-react-native';
import type { ResolvedExerciseFormGuide } from '../../formGuide';
import { theme } from '../../theme';
import { useReducedMotion } from '../recovery/useReducedMotion';
import ExerciseMuscleHighlightMap from './ExerciseMuscleHighlightMap';
import KinematicFigureCanvas from './KinematicFigureCanvas';

export interface ExerciseFormVisualStageProps {
  guide: ResolvedExerciseFormGuide;
}

export default function ExerciseFormVisualStage({
  guide,
}: ExerciseFormVisualStageProps) {
  const reducedMotion = useReducedMotion();
  const { width } = useWindowDimensions();
  const isDualPane = width >= 390;

  const [isPlaying, setIsPlaying] = useState<boolean>(() => !reducedMotion);
  const [scrubPhase, setScrubPhase] = useState<number>(0);
  const [view, setView] = useState<'front' | 'back'>(
    guide.dominantView ?? 'front',
  );
  const [mobilePane, setMobilePane] = useState<'motion' | 'muscles'>('motion');

  useEffect(() => {
    setView(guide.dominantView ?? 'front');
    setScrubPhase(0);
    setIsPlaying(!reducedMotion);
  }, [guide.exerciseId, guide.dominantView, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setIsPlaying(false);
    }
  }, [reducedMotion]);

  const effectivePlaying = isPlaying && !reducedMotion;
  const phaseBadgeText = effectivePlaying
    ? 'Live Form'
    : scrubPhase >= 0.75
      ? 'Peak'
      : 'Setup';

  const handleTogglePlay = () => {
    if (reducedMotion) return;
    Haptics.selectionAsync();
    setIsPlaying((prev) => !prev);
  };

  const handleScrub = (nextPhase: number) => {
    Haptics.selectionAsync();
    setIsPlaying(false);
    setScrubPhase(nextPhase);
  };

  const handleSelectView = (nextView: 'front' | 'back') => {
    if (view === nextView) return;
    Haptics.selectionAsync();
    setView(nextView);
  };

  const handleFlipView = () => {
    Haptics.selectionAsync();
    setView((prev) => (prev === 'front' ? 'back' : 'front'));
  };

  const handleSelectMobilePane = (pane: 'motion' | 'muscles') => {
    if (mobilePane === pane) return;
    Haptics.selectionAsync();
    setMobilePane(pane);
  };

  const isSetupActive = !effectivePlaying && scrubPhase < 0.25;
  const isPeakActive = !effectivePlaying && scrubPhase > 0.75;

  return (
    <View style={styles.stage}>
      <View style={styles.topBar}>
        <View style={styles.phaseBadge}>
          <View
            style={[
              styles.phaseDot,
              effectivePlaying ? styles.phaseDotLive : styles.phaseDotPaused,
            ]}
          />
          <Text style={styles.phaseBadgeText}>{phaseBadgeText}</Text>
        </View>

        <View style={styles.viewToggleGroup}>
          <Pressable
            onPress={() => handleSelectView('front')}
            style={({ pressed }) => [
              styles.viewSegment,
              view === 'front' && styles.viewSegmentActive,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Front muscle view"
            accessibilityState={{ selected: view === 'front' }}
          >
            <Text
              style={[
                styles.viewSegmentText,
                view === 'front' && styles.viewSegmentTextActive,
              ]}
            >
              Front
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleSelectView('back')}
            style={({ pressed }) => [
              styles.viewSegment,
              view === 'back' && styles.viewSegmentActive,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Back muscle view"
            accessibilityState={{ selected: view === 'back' }}
          >
            <Text
              style={[
                styles.viewSegmentText,
                view === 'back' && styles.viewSegmentTextActive,
              ]}
            >
              Back
            </Text>
          </Pressable>
        </View>
      </View>

      {!isDualPane && (
        <View style={styles.mobilePaneTrack}>
          <Pressable
            onPress={() => handleSelectMobilePane('motion')}
            style={({ pressed }) => [
              styles.mobilePaneBtn,
              mobilePane === 'motion' && styles.mobilePaneBtnActive,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Show form motion"
            accessibilityState={{ selected: mobilePane === 'motion' }}
          >
            <Text
              style={[
                styles.mobilePaneText,
                mobilePane === 'motion' && styles.mobilePaneTextActive,
              ]}
            >
              Motion
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleSelectMobilePane('muscles')}
            style={({ pressed }) => [
              styles.mobilePaneBtn,
              mobilePane === 'muscles' && styles.mobilePaneBtnActive,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Show target muscles"
            accessibilityState={{ selected: mobilePane === 'muscles' }}
          >
            <Text
              style={[
                styles.mobilePaneText,
                mobilePane === 'muscles' && styles.mobilePaneTextActive,
              ]}
            >
              Muscles
            </Text>
          </Pressable>
        </View>
      )}

      {isDualPane ? (
        <View style={styles.dualPaneRow}>
          <View style={styles.motionPane}>
            <KinematicFigureCanvas
              archetype={guide.archetype}
              params={guide.params}
              primaryZones={guide.primaryZones}
              secondaryZones={guide.secondaryZones}
              isPlaying={effectivePlaying}
              scrubPhase={scrubPhase}
            />
          </View>
          <View style={styles.verticalDivider} />
          <View style={styles.anatomyPane}>
            <Text style={styles.anatomyPaneLabel}>
              {view === 'front' ? 'Front' : 'Back'}
            </Text>
            <View style={styles.anatomyMapBox}>
              <ExerciseMuscleHighlightMap
                view={view}
                primaryUnitIds={guide.primaryUnitIds}
                secondaryUnitIds={guide.secondaryUnitIds}
                stabilizerUnitIds={guide.stabilizerUnitIds}
              />
            </View>
          </View>
        </View>
      ) : mobilePane === 'motion' ? (
        <View style={styles.singleMotionPane}>
          <KinematicFigureCanvas
            archetype={guide.archetype}
            params={guide.params}
            primaryZones={guide.primaryZones}
            secondaryZones={guide.secondaryZones}
            isPlaying={effectivePlaying}
            scrubPhase={scrubPhase}
          />
        </View>
      ) : (
        <View style={styles.singleMusclePane}>
          <Text style={styles.anatomyPaneLabel}>
            {view === 'front' ? 'Front' : 'Back'}
          </Text>
          <View style={styles.singleMuscleMapBox}>
            <ExerciseMuscleHighlightMap
              view={view}
              primaryUnitIds={guide.primaryUnitIds}
              secondaryUnitIds={guide.secondaryUnitIds}
              stabilizerUnitIds={guide.stabilizerUnitIds}
            />
          </View>
        </View>
      )}

      <View style={styles.controlStrip}>
        <Pressable
          onPress={handleTogglePlay}
          disabled={reducedMotion}
          style={({ pressed }) => [
            styles.controlPill,
            effectivePlaying && styles.controlPillActive,
            reducedMotion && styles.controlPillDisabled,
            pressed && !reducedMotion && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={
            reducedMotion
              ? 'Animation disabled by reduced motion setting'
              : effectivePlaying
                ? 'Pause motion preview'
                : 'Play motion preview'
          }
          accessibilityState={{
            disabled: reducedMotion,
            selected: effectivePlaying,
          }}
        >
          {effectivePlaying ? (
            <Pause size={14} color={theme.colors.background} />
          ) : (
            <Play
              size={14}
              color={
                reducedMotion
                  ? theme.colors.textMuted
                  : theme.colors.accentCyan
              }
            />
          )}
          <Text
            style={[
              styles.controlPillText,
              effectivePlaying && styles.controlPillTextActive,
              reducedMotion && styles.controlPillTextMuted,
            ]}
          >
            {effectivePlaying ? 'Pause' : 'Play'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => handleScrub(0)}
          style={({ pressed }) => [
            styles.controlPill,
            isSetupActive && styles.controlPillCyan,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Jump to setup phase"
          accessibilityState={{ selected: isSetupActive }}
        >
          <Text
            style={[
              styles.controlPillText,
              isSetupActive && styles.controlPillCyanText,
            ]}
          >
            Setup
          </Text>
        </Pressable>

        <Pressable
          onPress={() => handleScrub(1)}
          style={({ pressed }) => [
            styles.controlPill,
            isPeakActive && styles.controlPillCyan,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Jump to peak contraction phase"
          accessibilityState={{ selected: isPeakActive }}
        >
          <Text
            style={[
              styles.controlPillText,
              isPeakActive && styles.controlPillCyanText,
            ]}
          >
            Peak
          </Text>
        </Pressable>

        <Pressable
          onPress={handleFlipView}
          style={({ pressed }) => [
            styles.controlPill,
            styles.flipPill,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Flip anatomy map to ${view === 'front' ? 'back' : 'front'} view`}
          accessibilityState={{ selected: view === 'back' }}
        >
          <Eye size={14} color={theme.colors.textMuted} />
          <Text style={styles.controlPillText}>
            {view === 'front' ? 'Front' : 'Back'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  phaseBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.surfaceElevated,
  },
  phaseDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  phaseDotLive: {
    backgroundColor: theme.colors.accentCyan,
  },
  phaseDotPaused: {
    backgroundColor: theme.colors.textMuted,
  },
  phaseBadgeText: {
    fontFamily: theme.typography.semibold,
    fontSize: 12,
    color: theme.colors.text,
  },
  viewToggleGroup: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.sm,
    padding: 2,
  },
  viewSegment: {
    minWidth: 52,
    minHeight: 44,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.sm - 2,
  },
  viewSegmentActive: {
    backgroundColor: theme.colors.surfaceCard,
  },
  viewSegmentText: {
    fontFamily: theme.typography.semibold,
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  viewSegmentTextActive: {
    color: theme.colors.text,
  },
  mobilePaneTrack: {
    flexDirection: 'row',
    marginHorizontal: theme.spacing.sm,
    marginTop: theme.spacing.sm,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.sm,
    padding: 2,
  },
  mobilePaneBtn: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.sm - 2,
  },
  mobilePaneBtnActive: {
    backgroundColor: theme.colors.text,
  },
  mobilePaneText: {
    fontFamily: theme.typography.semibold,
    fontSize: 13,
    color: theme.colors.textMuted,
  },
  mobilePaneTextActive: {
    color: theme.colors.background,
  },
  dualPaneRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  motionPane: {
    flex: 3,
    aspectRatio: 240 / 210,
    minHeight: 165,
    padding: theme.spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: theme.colors.border,
  },
  anatomyPane: {
    flex: 2,
    minHeight: 165,
    padding: theme.spacing.xs,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  anatomyPaneLabel: {
    fontFamily: theme.typography.semibold,
    fontSize: 11,
    color: theme.colors.textMuted,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  anatomyMapBox: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  singleMotionPane: {
    width: '100%',
    aspectRatio: 240 / 210,
    minHeight: 180,
    padding: theme.spacing.sm,
  },
  singleMusclePane: {
    width: '100%',
    height: 220,
    padding: theme.spacing.sm,
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  singleMuscleMapBox: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  controlPill: {
    minHeight: 44,
    minWidth: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  controlPillActive: {
    backgroundColor: theme.colors.accentCyan,
    borderColor: theme.colors.accentCyan,
  },
  controlPillCyan: {
    backgroundColor: theme.colors.accentCyanFade,
    borderColor: theme.colors.accentCyan,
  },
  controlPillDisabled: {
    opacity: 0.45,
  },
  flipPill: {
    marginLeft: 'auto',
  },
  controlPillText: {
    fontFamily: theme.typography.semibold,
    fontSize: 13,
    color: theme.colors.text,
  },
  controlPillTextActive: {
    color: theme.colors.background,
  },
  controlPillTextMuted: {
    color: theme.colors.textMuted,
  },
  controlPillCyanText: {
    color: theme.colors.accentCyan,
  },
  pressed: {
    opacity: 0.72,
  },
});

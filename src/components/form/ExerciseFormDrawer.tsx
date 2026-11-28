import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AlertTriangle, CheckCircle2, Clock, Wind } from 'lucide-react-native';
import { resolveExerciseFormGuide } from '../../formGuide';
import {
  recoveryUnitDisplayById,
  type RecoveryUnitId,
} from '../../recovery/anatomy';
import { theme } from '../../theme';
import type { Exercise } from '../../trainingTypes';
import ExerciseFormVisualStage from './ExerciseFormVisualStage';

export interface ExerciseFormDrawerProps {
  exercise: Exercise;
}

type GuideTab = 'setup' | 'cues';

function formatUnitDisplayName(unitId: string): string {
  const raw =
    recoveryUnitDisplayById.get(unitId as RecoveryUnitId)?.name ?? unitId;
  return raw.replaceAll('\u00c2\u00b7', '\u00b7');
}

interface RoleChipsRowProps {
  roleLabel: string;
  dotColor: string;
  unitIds: readonly string[];
}

function RoleChipsRow({ roleLabel, dotColor, unitIds }: RoleChipsRowProps) {
  if (unitIds.length === 0) return null;

  return (
    <View style={styles.roleRow}>
      <View style={styles.roleBadge}>
        <View style={[styles.roleDot, { backgroundColor: dotColor }]} />
        <Text style={styles.roleLabel}>{roleLabel}</Text>
      </View>
      <View style={styles.chipWrap}>
        {unitIds.map((unitId) => (
          <View key={unitId} style={styles.muscleChip}>
            <Text style={styles.muscleChipText}>
              {formatUnitDisplayName(unitId)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function ExerciseFormDrawer({
  exercise,
}: ExerciseFormDrawerProps) {
  const guide = useMemo(
    () => resolveExerciseFormGuide(exercise),
    [exercise],
  );
  const [activeTab, setActiveTab] = useState<GuideTab>('setup');

  const handleSelectTab = (tab: GuideTab) => {
    if (activeTab === tab) return;
    Haptics.selectionAsync();
    setActiveTab(tab);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text style={styles.eyebrow}>PROPER FORM & TARGETS</Text>
          <Text style={styles.title} numberOfLines={2}>
            {guide.exerciseName}
          </Text>
        </View>
        <View style={styles.headerBadges}>
          <View style={styles.equipmentBadge}>
            <Text style={styles.equipmentBadgeText}>
              {guide.equipmentLabel}
            </Text>
          </View>
          {guide.isCustomFallback ? (
            <View style={styles.autoMappedBadge}>
              <Text style={styles.autoMappedBadgeText}>AUTO-MAPPED</Text>
            </View>
          ) : null}
        </View>
      </View>

      <ExerciseFormVisualStage guide={guide} />

      <View style={styles.legendSection}>
        <RoleChipsRow
          roleLabel="Primary"
          dotColor={theme.colors.accentCyan}
          unitIds={guide.primaryUnitIds}
        />
        <RoleChipsRow
          roleLabel="Secondary"
          dotColor={theme.colors.accentAmber}
          unitIds={guide.secondaryUnitIds}
        />
        <RoleChipsRow
          roleLabel="Stabilizers"
          dotColor={theme.colors.accentPurple}
          unitIds={guide.stabilizerUnitIds}
        />
      </View>

      <View style={styles.tempoBreathingCard}>
        <View style={styles.tempoRow}>
          <Clock size={15} color={theme.colors.accentCyan} />
          <View style={styles.tempoCopy}>
            <Text style={styles.tempoLabel}>Tempo</Text>
            <Text style={styles.tempoValue}>{guide.tempo}</Text>
          </View>
        </View>
        <View style={styles.tempoDivider} />
        <View style={styles.tempoRow}>
          <Wind size={15} color={theme.colors.accentCyan} />
          <View style={styles.tempoCopy}>
            <Text style={styles.tempoLabel}>Breathing</Text>
            <Text style={styles.tempoValue}>{guide.breathing}</Text>
          </View>
        </View>
      </View>

      <View style={styles.tabTrack}>
        <Pressable
          onPress={() => handleSelectTab('setup')}
          style={({ pressed }) => [
            styles.tabButton,
            activeTab === 'setup' && styles.tabButtonActive,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Setup and execution"
          accessibilityState={{ selected: activeTab === 'setup' }}
        >
          <Text
            style={[
              styles.tabButtonText,
              activeTab === 'setup' && styles.tabButtonTextActive,
            ]}
          >
            Setup & Execution
          </Text>
        </Pressable>
        <Pressable
          onPress={() => handleSelectTab('cues')}
          style={({ pressed }) => [
            styles.tabButton,
            activeTab === 'cues' && styles.tabButtonActive,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Cues and common mistakes"
          accessibilityState={{ selected: activeTab === 'cues' }}
        >
          <Text
            style={[
              styles.tabButtonText,
              activeTab === 'cues' && styles.tabButtonTextActive,
            ]}
          >
            Cues & Mistakes
          </Text>
        </Pressable>
      </View>

      {activeTab === 'setup' ? (
        <View style={styles.tabContent}>
          <Text style={styles.sectionHeader}>SETUP</Text>
          <View style={styles.listGroup}>
            {guide.setup.map((item, index) => (
              <View key={`setup-${index}`} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <Text style={styles.bodyText}>{item}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.sectionHeader, styles.sectionSpacing]}>
            EXECUTION
          </Text>
          <View style={styles.listGroup}>
            {guide.execution.map((step, index) => (
              <View key={`exec-${index}`} style={styles.stepRow}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>{index + 1}</Text>
                </View>
                <Text style={styles.bodyText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : (
        <View style={styles.tabContent}>
          <Text style={styles.sectionHeader}>KEY CUES</Text>
          <View style={styles.listGroup}>
            {guide.cues.map((cue, index) => (
              <View key={`cue-${index}`} style={styles.cueCard}>
                <CheckCircle2 size={16} color={theme.colors.accentCyan} />
                <Text style={styles.cueText}>{cue}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.sectionHeader, styles.sectionSpacing]}>
            COMMON MISTAKES
          </Text>
          <View style={styles.listGroup}>
            {guide.mistakes.map((mistake, index) => (
              <View key={`mistake-${index}`} style={styles.mistakeCard}>
                <AlertTriangle size={16} color={theme.colors.accentAmber} />
                <Text style={styles.mistakeText}>{mistake}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  eyebrow: {
    fontFamily: theme.typography.semibold,
    fontSize: 11,
    letterSpacing: 0.6,
    color: theme.colors.accentCyan,
  },
  title: {
    fontFamily: theme.typography.bold,
    fontSize: 16,
    color: theme.colors.text,
  },
  headerBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: theme.spacing.xs,
  },
  equipmentBadge: {
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
  },
  equipmentBadgeText: {
    fontFamily: theme.typography.semibold,
    fontSize: 11,
    color: theme.colors.text,
  },
  autoMappedBadge: {
    backgroundColor: theme.colors.accentAmberFade,
    borderRadius: theme.borderRadius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
  },
  autoMappedBadgeText: {
    fontFamily: theme.typography.semibold,
    fontSize: 10,
    letterSpacing: 0.4,
    color: theme.colors.accentAmber,
  },
  legendSection: {
    gap: theme.spacing.sm,
  },
  roleRow: {
    gap: theme.spacing.xs,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  roleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  roleLabel: {
    fontFamily: theme.typography.semibold,
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  muscleChip: {
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
  },
  muscleChipText: {
    fontFamily: theme.typography.sans,
    fontSize: 12,
    color: theme.colors.text,
  },
  tempoBreathingCard: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.sm,
    gap: theme.spacing.sm,
  },
  tempoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
  },
  tempoCopy: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  tempoLabel: {
    fontFamily: theme.typography.semibold,
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  tempoValue: {
    fontFamily: theme.typography.sans,
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.text,
  },
  tempoDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.border,
  },
  tabTrack: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.sm,
    padding: 2,
  },
  tabButton: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.sm - 2,
  },
  tabButtonActive: {
    backgroundColor: theme.colors.text,
  },
  tabButtonText: {
    fontFamily: theme.typography.semibold,
    fontSize: 13,
    color: theme.colors.text,
    textAlign: 'center',
  },
  tabButtonTextActive: {
    color: theme.colors.background,
  },
  tabContent: {
    gap: theme.spacing.xs,
  },
  sectionHeader: {
    fontFamily: theme.typography.semibold,
    fontSize: 12,
    letterSpacing: 0.6,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.xs,
  },
  sectionSpacing: {
    marginTop: theme.spacing.sm,
  },
  listGroup: {
    gap: theme.spacing.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.accentCyan,
    marginTop: 7,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
  },
  stepBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: theme.colors.accentCyanFade,
    borderWidth: 1,
    borderColor: theme.colors.accentCyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepBadgeText: {
    fontFamily: theme.typography.semibold,
    fontSize: 11,
    color: theme.colors.accentCyan,
  },
  bodyText: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.typography.sans,
    fontSize: 13,
    lineHeight: 19,
    color: theme.colors.text,
  },
  cueCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.accentCyanFade,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(100, 210, 255, 0.25)',
    padding: theme.spacing.sm,
  },
  cueText: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.typography.sans,
    fontSize: 13,
    lineHeight: 19,
    color: theme.colors.text,
  },
  mistakeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 159, 10, 0.35)',
    padding: theme.spacing.sm,
  },
  mistakeText: {
    flex: 1,
    minWidth: 0,
    fontFamily: theme.typography.sans,
    fontSize: 13,
    lineHeight: 19,
    color: theme.colors.text,
  },
  pressed: {
    opacity: 0.72,
  },
});

import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { MinimalPalette } from '@/constants/minimal-theme';
import { Spacing } from '@/constants/theme';
import type {
  NextStepAction,
  TipCategoryId,
  TipItem,
} from '@/types/agewise';

interface GrowthTipsProps {
  tips: TipItem[];
  nextSteps: NextStepAction[];
  isChildMode: boolean;
  lifeStageName: string;
}

type CategoryFilter = 'all' | TipCategoryId;

export function GrowthTips({
  tips,
  nextSteps,
  isChildMode,
  lifeStageName,
}: GrowthTipsProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [checkedStepIds, setCheckedStepIds] = useState<Record<string, boolean>>({});

  const visibleTips =
    selectedCategory === 'all'
      ? tips
      : tips.filter((tip) => tip.categoryId === selectedCategory);

  const completedCount = nextSteps.filter((step) => checkedStepIds[step.id]).length;

  const toggleStep = (id: string) => {
    setCheckedStepIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.container}>
      {/* Section E: Personalized Tips */}
      <Animated.View
        entering={FadeInDown.delay(220).duration(360)}
        style={styles.card}>
        <View style={styles.header}>
          <View style={styles.kickerRow}>
            <Text style={styles.kicker}>
              {isChildMode ? 'FAMILY & LEARNING GUIDANCE' : 'PERSONALIZED TIPS'}
            </Text>
            <EvidenceBadge type="editorial-guidance" />
          </View>
          <Text style={styles.title}>Practical Guidance for {lifeStageName}</Text>
          <Text style={styles.subtitle}>
            {isChildMode
              ? 'Age-appropriate educational, creative, and family-friendly ideas across 7 areas.'
              : 'Actionable suggestions across 7 pillars—tailored to your current life stage and cohort context.'}
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}>
          <Pressable
            onPress={() => setSelectedCategory('all')}
            accessibilityRole="button"
            accessibilityState={{ selected: selectedCategory === 'all' }}
            style={[
              styles.filterChip,
              selectedCategory === 'all' && styles.filterChipActive,
            ]}>
            <Text
              style={[
                styles.filterText,
                selectedCategory === 'all' && styles.filterTextActive,
              ]}>
              All ({tips.length})
            </Text>
          </Pressable>

          {tips.map((tip) => {
            const isSelected = selectedCategory === tip.categoryId;
            return (
              <Pressable
                key={tip.categoryId}
                onPress={() => setSelectedCategory(tip.categoryId)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                style={[styles.filterChip, isSelected && styles.filterChipActive]}>
                <Text
                  style={[styles.filterText, isSelected && styles.filterTextActive]}>
                  {tip.categoryLabel}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View>
          {visibleTips.map((tip, idx) => (
            <View
              key={tip.categoryId}
              style={[styles.tipRow, idx > 0 && styles.tipRowBorder]}>
              <View style={styles.tipIconWrap}>
                <SymbolView
                  name={tip.icon}
                  size={16}
                  tintColor={MinimalPalette.bluePrimary}
                />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipCategory}>{tip.categoryLabel}</Text>
                <Text style={styles.tipHeadline}>{tip.headline}</Text>
                <Text style={styles.tipBody}>{tip.guidance}</Text>
                {tip.cohortContextNote ? (
                  <View style={styles.cohortNote}>
                    <Text style={styles.cohortNoteText}>
                      Cohort lens: {tip.cohortContextNote}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* Section F: Your Next Steps */}
      <Animated.View
        entering={FadeInDown.delay(260).duration(360)}
        style={[styles.card, styles.nextStepsCard]}>
        <View style={styles.header}>
          <View style={styles.kickerRow}>
            <Text style={styles.kicker}>YOUR NEXT STEPS</Text>
            <View style={styles.progressBadge}>
              <Text style={styles.progressText}>
                {completedCount}/{nextSteps.length} chosen
              </Text>
            </View>
          </View>
          <Text style={styles.title}>Practical Actions to Start Now</Text>
          <Text style={styles.subtitle}>
            Tap any action below to mark what you want to put into motion first.
          </Text>
        </View>

        <View style={styles.stepsList}>
          {nextSteps.map((step) => {
            const isChecked = Boolean(checkedStepIds[step.id]);
            return (
              <Pressable
                key={step.id}
                onPress={() => toggleStep(step.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isChecked }}
                style={({ pressed }) => [
                  styles.stepItem,
                  isChecked && styles.stepItemChecked,
                  pressed && styles.pressed,
                ]}>
                <SymbolView
                  name={
                    isChecked
                      ? { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }
                      : {
                          ios: 'circle',
                          android: 'radio_button_unchecked',
                          web: 'radio_button_unchecked',
                        }
                  }
                  size={21}
                  tintColor={
                    isChecked ? MinimalPalette.bluePrimary : MinimalPalette.inkMuted
                  }
                />
                <View style={styles.stepContent}>
                  <View style={styles.stepTopRow}>
                    <Text
                      style={[
                        styles.stepTitle,
                        isChecked && styles.stepTitleChecked,
                      ]}>
                      {step.title}
                    </Text>
                    <View style={styles.timeframeBadge}>
                      <Text style={styles.timeframeText}>{step.timeframe}</Text>
                    </View>
                  </View>
                  <Text style={styles.stepDetail}>{step.detail}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  card: {
    backgroundColor: MinimalPalette.surface,
    borderRadius: 22,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 16,
  },
  nextStepsCard: {
    borderColor: MinimalPalette.blueLight,
    backgroundImage: 'linear-gradient(180deg, #F7FAFF 0%, #FFFFFF 45%)',
  },
  header: {
    gap: 6,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  kicker: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  title: {
    color: MinimalPalette.ink,
    fontSize: 19.5,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  subtitle: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 19,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 8,
  },
  filterChip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  filterChipActive: {
    backgroundColor: MinimalPalette.bluePrimary,
    borderColor: MinimalPalette.bluePrimary,
  },
  filterText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 12.5,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 14,
  },
  tipRowBorder: {
    borderTopWidth: 1,
    borderTopColor: MinimalPalette.divider,
  },
  tipIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  tipContent: {
    flex: 1,
    gap: 4,
  },
  tipCategory: {
    color: MinimalPalette.blueDeep,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  tipHeadline: {
    color: MinimalPalette.ink,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },
  tipBody: {
    color: MinimalPalette.inkSecondary,
    fontSize: 14,
    lineHeight: 20.5,
  },
  cohortNote: {
    marginTop: 6,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: MinimalPalette.blueSoft,
    borderLeftWidth: 3,
    borderLeftColor: MinimalPalette.bluePrimary,
  },
  cohortNoteText: {
    color: MinimalPalette.blueDark,
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '500',
  },
  progressBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  progressText: {
    color: MinimalPalette.blueDeep,
    fontSize: 11.5,
    fontWeight: '700',
  },
  stepsList: {
    gap: 10,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 14,
    borderRadius: 15,
    backgroundColor: MinimalPalette.surface,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  stepItemChecked: {
    borderColor: MinimalPalette.bluePrimary,
    backgroundColor: MinimalPalette.blueSoft,
  },
  stepContent: {
    flex: 1,
    gap: 4,
  },
  stepTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  stepTitle: {
    color: MinimalPalette.ink,
    fontSize: 14.5,
    fontWeight: '700',
    flex: 1,
  },
  stepTitleChecked: {
    textDecorationLine: 'line-through',
    color: MinimalPalette.inkMuted,
  },
  timeframeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  timeframeText: {
    color: MinimalPalette.blueDeep,
    fontSize: 11,
    fontWeight: '700',
  },
  stepDetail: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 19.5,
  },
  pressed: {
    opacity: 0.78,
  },
});

import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { MinimalPalette } from '@/constants/minimal-theme';
import { Spacing } from '@/constants/theme';
import type { StrengthsAndChallengesData } from '@/types/agewise';

interface StrengthsAndChallengesProps {
  data: StrengthsAndChallengesData;
}

type BalanceTab = 'strengths' | 'challenges';

export function StrengthsAndChallenges({ data }: StrengthsAndChallengesProps) {
  const [activeTab, setActiveTab] = useState<BalanceTab>('strengths');

  const groups =
    activeTab === 'strengths'
      ? [
          {
            title: 'Potential Strengths',
            items: data.potentialStrengths,
            dotColor: MinimalPalette.bluePrimary,
          },
          {
            title: 'Opportunities for Improvement',
            items: data.growthOpportunities,
            dotColor: '#0EA5E9',
          },
        ]
      : [
          {
            title: 'Common Challenges',
            items: data.commonChallenges,
            dotColor: '#64748B',
          },
          {
            title: 'Possible Blind Spots',
            items: data.possibleBlindSpots,
            dotColor: '#94A3B8',
          },
        ];

  return (
    <Animated.View
      entering={FadeInDown.delay(170).duration(360)}
      style={styles.card}>
      <View style={styles.header}>
        <View style={styles.kickerRow}>
          <Text style={styles.kicker}>BALANCED PERSPECTIVE</Text>
          <EvidenceBadge type="cohort-observation" />
        </View>
        <Text style={styles.title}>Strengths & Challenges</Text>
      </View>

      <View style={styles.disclaimerBox}>
        <SymbolView
          name={{ ios: 'info.circle', android: 'info', web: 'info' }}
          size={14}
          tintColor={MinimalPalette.inkMuted}
        />
        <Text style={styles.disclaimerText}>
          These are general cohort observations—not an assessment of your individual
          personality, strengths, or capabilities.
        </Text>
      </View>

      {/* Clean Minimal Blue-Touch Segmented Toggle */}
      <View style={styles.segmentBar}>
        <Pressable
          onPress={() => setActiveTab('strengths')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'strengths' }}
          style={[
            styles.segmentBtn,
            activeTab === 'strengths' && styles.segmentBtnActive,
          ]}>
          <Text
            style={[
              styles.segmentText,
              activeTab === 'strengths' && styles.segmentTextActive,
            ]}>
            Strengths & Growth
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('challenges')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'challenges' }}
          style={[
            styles.segmentBtn,
            activeTab === 'challenges' && styles.segmentBtnActive,
          ]}>
          <Text
            style={[
              styles.segmentText,
              activeTab === 'challenges' && styles.segmentTextActive,
            ]}>
            Challenges & Blind Spots
          </Text>
        </Pressable>
      </View>

      <View style={styles.groupsContainer}>
        {groups.map((group) => (
          <View key={group.title} style={styles.groupBlock}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            {group.items.map((point) => (
              <View key={point} style={styles.bulletRow}>
                <View style={[styles.bulletDot, { backgroundColor: group.dotColor }]} />
                <Text style={styles.bulletText}>{point}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: MinimalPalette.surface,
    borderRadius: 22,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 16,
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
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  disclaimerText: {
    flex: 1,
    color: MinimalPalette.inkSecondary,
    fontSize: 12.5,
    lineHeight: 18,
  },
  segmentBar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 14,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: MinimalPalette.surface,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  segmentText: {
    color: MinimalPalette.inkMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: MinimalPalette.blueDeep,
    fontWeight: '700',
  },
  groupsContainer: {
    gap: 18,
  },
  groupBlock: {
    gap: 10,
  },
  groupTitle: {
    color: MinimalPalette.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    color: MinimalPalette.inkSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
});

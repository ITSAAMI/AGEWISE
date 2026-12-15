import { SymbolView } from 'expo-symbols';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { MinimalPalette } from '@/constants/minimal-theme';
import { Spacing } from '@/constants/theme';
import { LIFE_STAGES } from '@/data/life-stages';
import type { LifeStageProfile } from '@/types/agewise';

interface LifeStageCardProps {
  lifeStage: LifeStageProfile;
}

export function LifeStageCard({ lifeStage }: LifeStageCardProps) {
  const activeIndex = LIFE_STAGES.findIndex((s) => s.id === lifeStage.id);

  return (
    <Animated.View
      entering={FadeInDown.delay(70).duration(360)}
      style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.kickerRow}>
          <Text style={styles.kicker}>YOUR LIFE STAGE</Text>
          <EvidenceBadge type="demographic-research" />
        </View>
        <View style={styles.titleRow}>
          <Text style={styles.stageName}>{lifeStage.name}</Text>
          <View style={styles.rangeBadge}>
            <Text style={styles.rangeBadgeText}>{lifeStage.ageRangeLabel}</Text>
          </View>
        </View>
      </View>

      {/* 8-stage minimal blue lifespan rail */}
      <View
        style={styles.railContainer}
        accessibilityLabel={`Stage ${activeIndex + 1} of ${LIFE_STAGES.length}: ${lifeStage.name}`}>
        <View style={styles.railSegments}>
          {LIFE_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <View
                key={stage.id}
                style={[
                  styles.railSegment,
                  {
                    backgroundColor: isActive
                      ? MinimalPalette.bluePrimary
                      : isPast
                        ? MinimalPalette.blueBorder
                        : MinimalPalette.border,
                    height: isActive ? 8 : 5,
                  },
                ]}
              />
            );
          })}
        </View>
        <View style={styles.railLabels}>
          <Text style={styles.railMicro}>0–12</Text>
          <Text style={styles.railActiveLabel}>
            Stage {activeIndex + 1} of {LIFE_STAGES.length}
          </Text>
          <Text style={styles.railMicro}>75+</Text>
        </View>
      </View>

      <Text style={styles.summary}>{lifeStage.summary}</Text>

      <View style={styles.themesWrap}>
        {lifeStage.keyThemes.map((item) => (
          <View key={item} style={styles.themeChip}>
            <Text style={styles.themeChipText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.noteRow}>
        <SymbolView
          name={{ ios: 'info.circle', android: 'info', web: 'info' }}
          size={14}
          tintColor={MinimalPalette.inkMuted}
        />
        <Text style={styles.noteText}>{lifeStage.flexibilityNote}</Text>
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
  headerRow: {
    gap: 8,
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  stageName: {
    color: MinimalPalette.ink,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  rangeBadge: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  rangeBadgeText: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '700',
  },
  railContainer: {
    gap: 6,
  },
  railSegments: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  railSegment: {
    flex: 1,
    borderRadius: 999,
  },
  railLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  railMicro: {
    color: MinimalPalette.inkMuted,
    fontSize: 11,
    fontWeight: '500',
  },
  railActiveLabel: {
    color: MinimalPalette.blueDeep,
    fontSize: 11,
    fontWeight: '700',
  },
  summary: {
    color: MinimalPalette.inkSecondary,
    fontSize: 14.5,
    lineHeight: 22,
  },
  themesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  themeChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  themeChipText: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '600',
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingTop: 4,
  },
  noteText: {
    flex: 1,
    color: MinimalPalette.inkMuted,
    fontSize: 12.5,
    lineHeight: 18,
  },
});

import { SymbolView } from 'expo-symbols';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { MinimalPalette } from '@/constants/minimal-theme';
import { Spacing } from '@/constants/theme';
import type {
  CrossPlatformSymbol,
  GenerationalCharacteristicsData,
} from '@/types/agewise';

interface GenerationalCharacteristicsProps {
  generationShortName: string;
  characteristics: GenerationalCharacteristicsData;
}

interface DimensionRow {
  key: keyof GenerationalCharacteristicsData;
  label: string;
  icon: CrossPlatformSymbol;
}

const DIMENSIONS: DimensionRow[] = [
  {
    key: 'culturalInfluences',
    label: 'Cultural Influences',
    icon: { ios: 'globe', android: 'public', web: 'public' },
  },
  {
    key: 'technologyExposure',
    label: 'Technology Exposure',
    icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
  },
  {
    key: 'communicationPreferences',
    label: 'Communication Preferences',
    icon: { ios: 'bubble.left.and.bubble.right.fill', android: 'groups', web: 'groups' },
  },
  {
    key: 'socialTrends',
    label: 'Common Social Trends',
    icon: { ios: 'chart.bar.fill', android: 'trending_up', web: 'trending_up' },
  },
  {
    key: 'learningAndWork',
    label: 'Learning & Working Environment',
    icon: { ios: 'book.fill', android: 'school', web: 'school' },
  },
];

export function GenerationalCharacteristics({
  generationShortName,
  characteristics,
}: GenerationalCharacteristicsProps) {
  return (
    <Animated.View
      entering={FadeInDown.delay(120).duration(360)}
      style={styles.card}>
      <View style={styles.header}>
        <View style={styles.kickerRow}>
          <Text style={styles.kicker}>GENERATIONAL CONTEXT</Text>
          <EvidenceBadge type="cohort-observation" />
        </View>
        <Text style={styles.title}>
          The World That Shaped {generationShortName}
        </Text>
        <Text style={styles.subtitle}>
          Broad environmental and cultural influences—individual experiences vary widely by
          region, family, and background.
        </Text>
      </View>

      <View>
        {DIMENSIONS.map((dim, idx) => {
          const items = characteristics[dim.key];
          return (
            <View
              key={dim.key}
              style={[styles.row, idx > 0 && styles.rowBorder]}>
              <View style={styles.iconWrap}>
                <SymbolView
                  name={dim.icon}
                  size={16}
                  tintColor={MinimalPalette.bluePrimary}
                />
              </View>
              <View style={styles.rowContent}>
                <Text style={styles.rowLabel}>{dim.label}</Text>
                {items.map((point) => (
                  <Text key={point} style={styles.rowBody}>
                    {point}
                  </Text>
                ))}
              </View>
            </View>
          );
        })}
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
    gap: 14,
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
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 13,
  },
  rowBorder: {
    borderTopWidth: 1,
    borderTopColor: MinimalPalette.divider,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  rowContent: {
    flex: 1,
    gap: 4,
  },
  rowLabel: {
    color: MinimalPalette.ink,
    fontSize: 14.5,
    fontWeight: '700',
  },
  rowBody: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 20,
  },
});

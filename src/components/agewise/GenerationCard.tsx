import { SymbolView } from 'expo-symbols';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { MinimalPalette } from '@/constants/minimal-theme';
import { Fonts, Spacing } from '@/constants/theme';
import type { DiscoveryResultData } from '@/types/agewise';
import { formatYearRange } from '@/utils/age-engine';

interface GenerationCardProps {
  result: DiscoveryResultData;
}

export function GenerationCard({ result }: GenerationCardProps) {
  const { age, generation, boundaryNote, formattedDob } = result;
  const genLight = generation.visual.light;

  const displayFont =
    generation.visual.displayFontStyle === 'serif'
      ? Fonts.serif
      : generation.visual.displayFontStyle === 'rounded'
        ? Fonts.rounded
        : Fonts.sans;

  return (
    <Animated.View entering={FadeInDown.duration(360)} style={styles.wrapper}>
      {/* Minimal White + Blue Touch Identity Card */}
      <View style={styles.identityCard}>
        {/* Subtle Generation + Blue Accent Top Stripe */}
        <View
          style={[
            styles.accentBar,
            {
              backgroundColor: MinimalPalette.bluePrimary,
              backgroundImage: `linear-gradient(90deg, ${MinimalPalette.bluePrimary} 0%, ${genLight.accent} 100%)`,
            },
          ]}
        />

        <View style={styles.cardBody}>
          <View style={styles.topRow}>
            <EvidenceBadge type="demographic-research" blueTint />
            <View style={styles.yearRangePill}>
              <Text style={styles.yearRangeText}>{formatYearRange(generation)}</Text>
            </View>
          </View>

          <View style={styles.identityRow}>
            <View
              style={[
                styles.emblemBox,
                {
                  backgroundColor: MinimalPalette.blueSoft,
                  borderColor: MinimalPalette.blueLight,
                },
              ]}>
              <SymbolView
                name={generation.visual.emblemSymbol}
                size={26}
                tintColor={genLight.accent}
              />
            </View>
            <View style={styles.identityText}>
              <Text style={[styles.eraTagline, { color: MinimalPalette.bluePrimary }]}>
                {generation.visual.eraTagline}
              </Text>
              <Text style={[styles.genName, { fontFamily: displayFont }]}>
                {generation.name}
              </Text>
            </View>
          </View>

          {/* Crisp Minimal Exact Age Readout */}
          <View style={styles.ageStrip}>
            <View style={styles.ageUnit}>
              <Text style={styles.ageNumber}>{age.years}</Text>
              <Text style={styles.ageLabel}>{age.years === 1 ? 'Year' : 'Years'}</Text>
            </View>
            <View style={styles.ageDivider} />
            <View style={styles.ageUnit}>
              <Text style={styles.ageNumber}>{age.months}</Text>
              <Text style={styles.ageLabel}>{age.months === 1 ? 'Month' : 'Months'}</Text>
            </View>
            <View style={styles.ageDivider} />
            <View style={styles.ageUnit}>
              <Text style={styles.ageNumber}>{age.days}</Text>
              <Text style={styles.ageLabel}>{age.days === 1 ? 'Day' : 'Days'}</Text>
            </View>
          </View>

          {/* Sub-metrics row */}
          <View style={styles.metaFooter}>
            <Text style={styles.metaText}>Born {formattedDob}</Text>
            <Text style={styles.metaDot}>·</Text>
            <Text style={styles.metaText}>
              {age.totalDaysLived.toLocaleString()} days lived
            </Text>
            <Text style={styles.metaDot}>·</Text>
            <Text style={styles.metaHighlight}>
              {age.isBirthdayToday
                ? 'Happy Birthday today!'
                : `${age.daysUntilNextBirthday}d until turning ${age.nextAge}`}
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Short Introduction & Historical Background */}
          <View style={styles.contextBlock}>
            <Text style={styles.introText}>{generation.introduction}</Text>
            <Text style={styles.historyText}>{generation.historicalContext}</Text>
          </View>

          {/* Boundary Uncertainty / Cusp Note */}
          <View style={styles.boundaryBox}>
            <View style={styles.boundaryHeader}>
              <SymbolView
                name={{ ios: 'info.circle.fill', android: 'info', web: 'info' }}
                size={14}
                tintColor={MinimalPalette.bluePrimary}
              />
              <Text style={styles.boundaryTitle}>
                {boundaryNote.isNearBoundary && boundaryNote.cuspLabel
                  ? `Near a Cohort Boundary · ${boundaryNote.cuspLabel}`
                  : 'About Generational Boundaries'}
              </Text>
            </View>
            <Text style={styles.boundaryText}>{boundaryNote.explanation}</Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  identityCard: {
    backgroundColor: MinimalPalette.surface,
    backgroundImage: 'linear-gradient(180deg, #F5F9FF 0%, #FFFFFF 42%)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    overflow: 'hidden',
  },
  accentBar: {
    height: 4,
    width: '100%',
  },
  cardBody: {
    padding: Spacing.four,
    gap: 18,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  yearRangePill: {
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  yearRangeText: {
    color: MinimalPalette.inkSecondary,
    fontFamily: Fonts.mono,
    fontSize: 11.5,
    fontWeight: '700',
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  emblemBox: {
    width: 54,
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  identityText: {
    flex: 1,
    gap: 2,
  },
  eraTagline: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  genName: {
    color: MinimalPalette.ink,
    fontSize: 27,
    lineHeight: 32,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  ageStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MinimalPalette.blueSoft,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  ageUnit: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  ageNumber: {
    color: MinimalPalette.blueDeep,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  ageLabel: {
    color: MinimalPalette.inkMuted,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  ageDivider: {
    width: 1,
    height: 30,
    backgroundColor: MinimalPalette.blueBorder,
  },
  metaFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 12.5,
    fontWeight: '500',
  },
  metaHighlight: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '600',
  },
  metaDot: {
    color: MinimalPalette.border,
    fontSize: 12.5,
  },
  divider: {
    height: 1,
    backgroundColor: MinimalPalette.divider,
  },
  contextBlock: {
    gap: 8,
  },
  introText: {
    color: MinimalPalette.ink,
    fontSize: 15,
    lineHeight: 22.5,
    fontWeight: '500',
  },
  historyText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  boundaryBox: {
    backgroundColor: MinimalPalette.surfaceMuted,
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 5,
  },
  boundaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  boundaryTitle: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '700',
    flex: 1,
  },
  boundaryText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
});

import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { MinimalPalette } from '@/constants/minimal-theme';
import { Fonts, Spacing } from '@/constants/theme';
import { GENERATION_BOUNDARIES, GENERATIONS_BY_ID } from '@/data/generations';

interface HeroHeaderProps {
  compact?: boolean;
  onOpenAbout: () => void;
  onResetToHome?: () => void;
}

const PRIMARY_COHORTS = GENERATION_BOUNDARIES.filter((g) => g.isPrimaryTableEntry);

export function HeroHeader({
  compact = false,
  onOpenAbout,
  onResetToHome,
}: HeroHeaderProps) {
  if (compact) {
    return (
      <View style={styles.compactBar}>
        <Pressable
          onPress={onResetToHome}
          accessibilityRole="button"
          accessibilityLabel="Return to date of birth input"
          style={({ pressed }) => [styles.brandRow, pressed && styles.pressed]}>
          <View style={styles.logoMark}>
            <SymbolView
              name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
              size={13}
              tintColor="#FFFFFF"
            />
          </View>
          <Text style={styles.wordmarkCompact}>AGEWISE</Text>
        </Pressable>

        <View style={styles.compactActions}>
          {onResetToHome && (
            <Pressable
              onPress={onResetToHome}
              accessibilityRole="button"
              accessibilityLabel="Change Date of Birth"
              style={({ pressed }) => [styles.compactButton, pressed && styles.pressed]}>
              <SymbolView
                name={{ ios: 'calendar', android: 'calendar_today', web: 'calendar_today' }}
                size={13}
                tintColor={MinimalPalette.blueDeep}
              />
              <Text style={styles.compactButtonText}>New Date</Text>
            </Pressable>
          )}
          <Pressable
            onPress={onOpenAbout}
            accessibilityRole="button"
            accessibilityLabel="About Agewise and developer"
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
            <SymbolView
              name={{ ios: 'info.circle', android: 'info', web: 'info' }}
              size={16}
              tintColor={MinimalPalette.bluePrimary}
            />
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <Animated.View entering={FadeInDown.duration(360)} style={styles.heroWrapper}>
      <View style={styles.heroCard}>
        {/* Top Blue Accent Strip */}
        <View style={styles.topAccentLine} />

        <View style={styles.heroInner}>
          {/* Top brand & about bar */}
          <View style={styles.topRow}>
            <View style={styles.brandRow}>
              <View style={styles.logoMark}>
                <SymbolView
                  name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
                  size={14}
                  tintColor="#FFFFFF"
                />
              </View>
              <Text style={styles.wordmark}>AGEWISE</Text>
            </View>

            <Pressable
              onPress={onOpenAbout}
              accessibilityRole="button"
              accessibilityLabel="Open About and Methodology"
              style={({ pressed }) => [styles.aboutPill, pressed && styles.pressed]}>
              <SymbolView
                name={{ ios: 'person.crop.circle', android: 'person', web: 'person' }}
                size={13}
                tintColor={MinimalPalette.blueDeep}
              />
              <Text style={styles.aboutPillText}>About</Text>
            </Pressable>
          </View>

          {/* Hero Typography */}
          <View style={styles.headlineBlock}>
            <Text style={styles.heading}>
              Discover Your Generation.{'\n'}
              <Text style={styles.headingBlue}>Understand Your Journey.</Text>
            </Text>
            <Text style={styles.subtitle}>
              Your birth date tells a story about the world you grew up in.
            </Text>
          </View>

          {/* Subtle Minimal 7-Era Spectrum Strip */}
          <View
            style={styles.spectrumContainer}
            accessibilityLabel="Timeline representing seven generations from 1928 to 2039">
            <View style={styles.spectrumHeader}>
              <Text style={styles.spectrumYear}>1928</Text>
              <Text style={styles.spectrumCaption}>SEVEN GENERATIONAL ERAS</Text>
              <Text style={styles.spectrumYear}>2039</Text>
            </View>
            <View style={styles.spectrumTrack}>
              {PRIMARY_COHORTS.map((cohort) => {
                const profile = GENERATIONS_BY_ID[cohort.id];
                return (
                  <View
                    key={cohort.id}
                    style={[
                      styles.spectrumSegment,
                      { backgroundColor: profile.visual.light.accent },
                    ]}
                  />
                );
              })}
            </View>
            <View style={styles.spectrumLabelsRow}>
              <Text style={styles.spectrumMicro}>Silent</Text>
              <Text style={styles.spectrumMicro}>Boomer</Text>
              <Text style={styles.spectrumMicro}>Gen X</Text>
              <Text style={styles.spectrumMicro}>Millennial</Text>
              <Text style={styles.spectrumMicro}>Gen Z</Text>
              <Text style={styles.spectrumMicro}>Alpha</Text>
              <Text style={styles.spectrumMicro}>Beta</Text>
            </View>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  heroWrapper: {
    width: '100%',
  },
  heroCard: {
    backgroundColor: MinimalPalette.surface,
    backgroundImage: 'linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 68%)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    overflow: 'hidden',
  },
  topAccentLine: {
    height: 4,
    width: '100%',
    backgroundColor: MinimalPalette.bluePrimary,
    backgroundImage: 'linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)',
  },
  heroInner: {
    paddingHorizontal: Spacing.four,
    paddingTop: 20,
    paddingBottom: 22,
    gap: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: MinimalPalette.bluePrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    color: MinimalPalette.ink,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2.2,
  },
  aboutPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  aboutPillText: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '700',
  },
  headlineBlock: {
    gap: 8,
  },
  heading: {
    color: MinimalPalette.ink,
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headingBlue: {
    color: MinimalPalette.bluePrimary,
  },
  subtitle: {
    color: MinimalPalette.inkSecondary,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
  },
  spectrumContainer: {
    backgroundColor: MinimalPalette.surfaceMuted,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 8,
  },
  spectrumHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spectrumYear: {
    color: MinimalPalette.blueDeep,
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
  },
  spectrumCaption: {
    color: MinimalPalette.inkMuted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  spectrumTrack: {
    flexDirection: 'row',
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
    gap: 3,
  },
  spectrumSegment: {
    flex: 1,
    borderRadius: 999,
    opacity: 0.85,
  },
  spectrumLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  spectrumMicro: {
    color: MinimalPalette.inkMuted,
    fontSize: 9.5,
    fontWeight: '600',
  },
  compactBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: MinimalPalette.border,
  },
  wordmarkCompact: {
    color: MinimalPalette.ink,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
  },
  compactActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  compactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  compactButtonText: {
    color: MinimalPalette.blueDeep,
    fontSize: 12.5,
    fontWeight: '700',
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.72,
  },
});

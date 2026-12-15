import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { type ComponentRef, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DOBPicker } from '@/components/agewise/DOBPicker';
import { GenerationResult } from '@/components/agewise/GenerationResult';
import { HeroHeader } from '@/components/agewise/HeroHeader';
import { MinimalPalette } from '@/constants/minimal-theme';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { DEVELOPER_PROFILE } from '@/data/developer';
import type {
  CrossPlatformSymbol,
  DateOfBirthInput,
  DiscoveryResultData,
} from '@/types/agewise';
import { buildDiscoveryResult } from '@/utils/age-engine';

const VALUE_PILLARS: {
  title: string;
  description: string;
  icon: CrossPlatformSymbol;
}[] = [
  {
    title: 'Exact Age & Generation',
    description: 'Calendar-accurate years, months, and days paired with historical cohort context.',
    icon: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  },
  {
    title: 'Life-Stage Guidance',
    description: 'Practical tips across career, learning, finance, tech, relationships, and health.',
    icon: { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up', web: 'trending_up' },
  },
  {
    title: 'Decision Assistant',
    description: 'Turn your current goals and challenges into a tailored next-step plan.',
    icon: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  },
];

export default function HomeScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const [lastDob, setLastDob] = useState<DateOfBirthInput | null>(null);
  const [result, setResult] = useState<DiscoveryResultData | null>(null);

  const handleCalculate = (dob: DateOfBirthInput) => {
    Keyboard.dismiss();
    const computed = buildDiscoveryResult(dob);
    setLastDob(dob);
    setResult(computed);
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    });
  };

  const handleResetToPicker = () => {
    setResult(null);
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    });
  };

  const handleOpenAbout = () => {
    router.push('/about');
  };

  const bottomPadding = safeAreaInsets.bottom + BottomTabInset + Spacing.four;
  const topPadding = Platform.OS === 'web' ? Spacing.six : safeAreaInsets.top + Spacing.two;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: topPadding,
            paddingBottom: bottomPadding,
            paddingLeft: Math.max(Spacing.three, safeAreaInsets.left + Spacing.three),
            paddingRight: Math.max(Spacing.three, safeAreaInsets.right + Spacing.three),
          },
        ]}>
        <View style={styles.innerContainer}>
          {result ? (
            <>
              <HeroHeader
                compact
                onOpenAbout={handleOpenAbout}
                onResetToHome={handleResetToPicker}
              />
              <GenerationResult
                key={`${result.dob.year}-${result.dob.month}-${result.dob.day}`}
                result={result}
                onChangeDate={handleResetToPicker}
                onOpenAbout={handleOpenAbout}
              />
            </>
          ) : (
            <>
              <HeroHeader onOpenAbout={handleOpenAbout} />
              <DOBPicker initialDob={lastDob} onSubmit={handleCalculate} />

              {/* Minimal Value Overview */}
              <View style={styles.pillarsContainer}>
                <Text style={styles.pillarsKicker}>WHAT YOU&apos;LL DISCOVER</Text>
                {VALUE_PILLARS.map((pillar, idx) => (
                  <View
                    key={pillar.title}
                    style={[styles.pillarRow, idx > 0 && styles.pillarRowBorder]}>
                    <View style={styles.pillarIcon}>
                      <SymbolView
                        name={pillar.icon}
                        size={16}
                        tintColor={MinimalPalette.bluePrimary}
                      />
                    </View>
                    <View style={styles.pillarText}>
                      <Text style={styles.pillarTitle}>{pillar.title}</Text>
                      <Text style={styles.pillarDesc}>{pillar.description}</Text>
                    </View>
                  </View>
                ))}
              </View>

              {/* Developer & About Quick Card */}
              <Pressable
                onPress={handleOpenAbout}
                accessibilityRole="button"
                accessibilityLabel="View developer profile and methodology"
                style={({ pressed }) => [
                  styles.developerCard,
                  pressed && styles.pressed,
                ]}>
                <View style={styles.devAvatar}>
                  <Text style={styles.devAvatarText}>{DEVELOPER_PROFILE.initials}</Text>
                </View>
                <View style={styles.devInfo}>
                  <Text style={styles.devLabel}>DEVELOPED BY</Text>
                  <Text style={styles.devName}>{DEVELOPER_PROFILE.fullName}</Text>
                  <Text style={styles.devSubtitle} numberOfLines={1}>
                    Software Engineer · Lecturer · AI Enthusiast
                  </Text>
                </View>
                <View style={styles.devArrow}>
                  <SymbolView
                    name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                    size={14}
                    tintColor={MinimalPalette.bluePrimary}
                  />
                </View>
              </Pressable>
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: MinimalPalette.canvasSubtle,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: 16,
  },
  pillarsContainer: {
    backgroundColor: MinimalPalette.surface,
    borderRadius: 22,
    paddingHorizontal: Spacing.four,
    paddingTop: 18,
    paddingBottom: 6,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  pillarsKicker: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginBottom: 6,
  },
  pillarRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 13,
  },
  pillarRowBorder: {
    borderTopWidth: 1,
    borderTopColor: MinimalPalette.divider,
  },
  pillarIcon: {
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
  pillarText: {
    flex: 1,
    gap: 2,
  },
  pillarTitle: {
    color: MinimalPalette.ink,
    fontSize: 14.5,
    fontWeight: '700',
  },
  pillarDesc: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  developerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: MinimalPalette.surface,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
  },
  devAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: MinimalPalette.bluePrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  devAvatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  devInfo: {
    flex: 1,
    gap: 2,
  },
  devLabel: {
    color: MinimalPalette.bluePrimary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  devName: {
    color: MinimalPalette.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  devSubtitle: {
    color: MinimalPalette.inkSecondary,
    fontSize: 12.5,
  },
  devArrow: {
    width: 30,
    height: 30,
    borderRadius: 999,
    backgroundColor: MinimalPalette.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.78,
  },
});

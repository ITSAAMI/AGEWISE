import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DecisionQuestionnaire } from '@/components/agewise/DecisionQuestionnaire';
import { GenerationalCharacteristics } from '@/components/agewise/GenerationalCharacteristics';
import { GenerationCard } from '@/components/agewise/GenerationCard';
import { GrowthTips } from '@/components/agewise/GrowthTips';
import { LifeStageCard } from '@/components/agewise/LifeStageCard';
import { StrengthsAndChallenges } from '@/components/agewise/StrengthsAndChallenges';
import { MinimalPalette } from '@/constants/minimal-theme';
import type { DiscoveryResultData } from '@/types/agewise';

interface GenerationResultProps {
  result: DiscoveryResultData;
  onChangeDate: () => void;
  onOpenAbout: () => void;
}

export function GenerationResult({
  result,
  onChangeDate,
  onOpenAbout,
}: GenerationResultProps) {
  return (
    <View style={styles.container}>
      {/* A. Your Identity */}
      <GenerationCard result={result} />

      {/* B. Your Life Stage */}
      <LifeStageCard lifeStage={result.lifeStage} />

      {/* C. Generational Characteristics */}
      <GenerationalCharacteristics
        generationShortName={result.generation.shortName}
        characteristics={result.generation.characteristics}
      />

      {/* D. Strengths & Challenges */}
      <StrengthsAndChallenges data={result.generation.strengthsAndChallenges} />

      {/* E. Personalized Tips & F. Your Next Steps */}
      <GrowthTips
        tips={result.tips}
        nextSteps={result.nextSteps}
        isChildMode={result.lifeStage.isChildMode}
        lifeStageName={result.lifeStage.name}
      />

      {/* 4. Decision-Making Assistant */}
      <DecisionQuestionnaire
        lifeStage={result.lifeStage}
        generation={result.generation}
      />

      {/* Footer Actions */}
      <View style={styles.footerActions}>
        <Pressable
          onPress={onChangeDate}
          accessibilityRole="button"
          style={({ pressed }) => [styles.footerBtn, pressed && styles.pressed]}>
          <SymbolView
            name={{ ios: 'calendar', android: 'calendar_today', web: 'calendar_today' }}
            size={15}
            tintColor={MinimalPalette.bluePrimary}
          />
          <Text style={styles.footerBtnText}>Explore Another Date</Text>
        </Pressable>

        <Pressable
          onPress={onOpenAbout}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.footerBtn,
            styles.footerBtnBlue,
            pressed && styles.pressed,
          ]}>
          <SymbolView
            name={{ ios: 'person.crop.circle', android: 'person', web: 'person' }}
            size={15}
            tintColor={MinimalPalette.blueDeep}
          />
          <Text style={styles.footerBtnBlueText}>About & Developer</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 16,
  },
  footerActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  footerBtn: {
    flex: 1,
    minWidth: 150,
    height: 48,
    borderRadius: 14,
    backgroundColor: MinimalPalette.surface,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 14,
  },
  footerBtnBlue: {
    backgroundColor: MinimalPalette.blueSoft,
    borderColor: MinimalPalette.blueLight,
  },
  footerBtnText: {
    color: MinimalPalette.ink,
    fontSize: 13.5,
    fontWeight: '600',
  },
  footerBtnBlueText: {
    color: MinimalPalette.blueDeep,
    fontSize: 13.5,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.72,
  },
});

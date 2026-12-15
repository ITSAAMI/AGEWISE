import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { EvidenceBadge } from '@/components/agewise/EvidenceBadge';
import { MinimalPalette } from '@/constants/minimal-theme';
import { Spacing } from '@/constants/theme';
import {
  generateDecisionPlan,
  getQuestionnaireOptions,
} from '@/data/recommendations';
import type {
  DecisionPlan,
  FocusAreaId,
  GenerationProfile,
  LifeStageProfile,
} from '@/types/agewise';

interface DecisionQuestionnaireProps {
  lifeStage: LifeStageProfile;
  generation: GenerationProfile;
}

export function DecisionQuestionnaire({
  lifeStage,
  generation,
}: DecisionQuestionnaireProps) {
  const options = getQuestionnaireOptions(lifeStage.isChildMode);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [customGoal, setCustomGoal] = useState('');
  const [focusArea, setFocusArea] = useState<FocusAreaId>(
    lifeStage.isChildMode ? 'education' : 'career'
  );
  const [skillToImprove, setSkillToImprove] = useState('');
  const [biggestChallenge, setBiggestChallenge] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [plan, setPlan] = useState<DecisionPlan | null>(null);

  const toggleGoal = (goal: string) => {
    setValidationError(null);
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((item) => item !== goal) : [...prev, goal]
    );
  };

  const handleGenerate = () => {
    const hasGoal = selectedGoals.length > 0 || customGoal.trim().length > 0;
    const hasSkill = skillToImprove.trim().length > 0;
    const hasChallenge = biggestChallenge.trim().length > 0;

    if (!hasGoal && !hasSkill && !hasChallenge) {
      setValidationError(
        'Choose at least one goal, skill, or challenge so your recommendations reflect your real situation.'
      );
      return;
    }

    setValidationError(null);
    const nextPlan = generateDecisionPlan(
      {
        goals: selectedGoals,
        customGoal,
        focusArea,
        skillToImprove,
        biggestChallenge,
      },
      lifeStage,
      generation
    );
    setPlan(nextPlan);
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(300).duration(360)}
      style={[styles.card, (isOpen || plan) && styles.cardActive]}>
      <View style={styles.header}>
        <View style={styles.kickerRow}>
          <Text style={styles.kicker}>DECISION-MAKING ASSISTANT</Text>
          <EvidenceBadge type="personalized-answers" blueTint />
        </View>

        <Text style={styles.title}>
          {lifeStage.isChildMode
            ? 'Build a Fun Personal Learning Plan'
            : 'Personalize Your Action Plan'}
        </Text>
        <Text style={styles.subtitle}>
          A birth date alone never determines your path. Answer 4 quick questions to turn
          your current goals and challenges into concrete next decisions.
        </Text>
      </View>

      {!isOpen && !plan ? (
        <Pressable
          onPress={() => setIsOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="Start 4-question decision assistant"
          style={({ pressed }) => [styles.launchButton, pressed && styles.pressed]}>
          <SymbolView
            name={{ ios: 'slider.horizontal.3', android: 'tune', web: 'tune' }}
            size={16}
            tintColor="#FFFFFF"
          />
          <Text style={styles.launchButtonText}>Start 4-Question Reflection</Text>
        </Pressable>
      ) : null}

      {isOpen && !plan ? (
        <Animated.View entering={FadeIn.duration(220)} style={styles.form}>
          {/* Question 1 */}
          <View style={styles.questionBlock}>
            <Text style={styles.questionNumber}>1 OF 4 · CURRENT GOALS</Text>
            <Text style={styles.questionPrompt}>What are your current goals?</Text>
            <View style={styles.chipGrid}>
              {options.goalOptions.map((goal) => {
                const selected = selectedGoals.includes(goal);
                return (
                  <Pressable
                    key={goal}
                    onPress={() => toggleGoal(goal)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selected }}
                    style={[styles.chip, selected && styles.chipSelected]}>
                    <Text
                      style={[styles.chipText, selected && styles.chipTextSelected]}>
                      {goal}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <TextInput
              value={customGoal}
              onChangeText={(val) => {
                setCustomGoal(val);
                setValidationError(null);
              }}
              placeholder="Optional: add your own goal..."
              placeholderTextColor={MinimalPalette.inkMuted}
              style={styles.input}
            />
          </View>

          {/* Question 2 */}
          <View style={styles.questionBlock}>
            <Text style={styles.questionNumber}>2 OF 4 · PRIMARY FOCUS</Text>
            <Text style={styles.questionPrompt}>
              {lifeStage.isChildMode
                ? 'Which area excites you most right now?'
                : 'Are you focusing on education, career, business, or personal development?'}
            </Text>
            <View style={styles.focusGrid}>
              {options.focusOptions.map((item) => {
                const selected = focusArea === item.id;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setFocusArea(item.id)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    style={[styles.focusOption, selected && styles.focusOptionSelected]}>
                    <Text
                      style={[
                        styles.focusLabel,
                        selected && styles.focusLabelSelected,
                      ]}>
                      {item.label}
                    </Text>
                    <Text style={styles.focusSub}>{item.subtitle}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Question 3 */}
          <View style={styles.questionBlock}>
            <Text style={styles.questionNumber}>3 OF 4 · TARGET SKILL</Text>
            <Text style={styles.questionPrompt}>
              What skill would you like to improve?
            </Text>
            <View style={styles.chipGrid}>
              {options.skillOptions.map((skill) => {
                const selected = skillToImprove === skill;
                return (
                  <Pressable
                    key={skill}
                    onPress={() => {
                      setSkillToImprove(selected ? '' : skill);
                      setValidationError(null);
                    }}
                    style={[styles.chip, selected && styles.chipSelected]}>
                    <Text
                      style={[styles.chipText, selected && styles.chipTextSelected]}>
                      {skill}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <TextInput
              value={skillToImprove}
              onChangeText={(val) => {
                setSkillToImprove(val);
                setValidationError(null);
              }}
              placeholder="Or type any skill you want to sharpen..."
              placeholderTextColor={MinimalPalette.inkMuted}
              style={styles.input}
            />
          </View>

          {/* Question 4 */}
          <View style={styles.questionBlock}>
            <Text style={styles.questionNumber}>4 OF 4 · BIGGEST CHALLENGE</Text>
            <Text style={styles.questionPrompt}>
              What is your biggest current challenge?
            </Text>
            <View style={styles.chipGrid}>
              {options.challengeOptions.map((challenge) => {
                const selected = biggestChallenge === challenge;
                return (
                  <Pressable
                    key={challenge}
                    onPress={() => {
                      setBiggestChallenge(selected ? '' : challenge);
                      setValidationError(null);
                    }}
                    style={[styles.chip, selected && styles.chipSelected]}>
                    <Text
                      style={[styles.chipText, selected && styles.chipTextSelected]}>
                      {challenge}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <TextInput
              value={biggestChallenge}
              onChangeText={(val) => {
                setBiggestChallenge(val);
                setValidationError(null);
              }}
              placeholder="Or describe your current hurdle..."
              placeholderTextColor={MinimalPalette.inkMuted}
              style={styles.input}
            />
          </View>

          {validationError ? (
            <Text style={styles.errorText}>{validationError}</Text>
          ) : null}

          <View style={styles.formActions}>
            <Pressable
              onPress={() => setIsOpen(false)}
              style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}>
              <Text style={styles.secondaryBtnText}>Close</Text>
            </Pressable>

            <Pressable
              onPress={handleGenerate}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
              <Text style={styles.primaryBtnText}>Generate Action Plan</Text>
              <SymbolView
                name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
                size={15}
                tintColor="#FFFFFF"
              />
            </Pressable>
          </View>
        </Animated.View>
      ) : null}

      {plan ? (
        <Animated.View entering={FadeIn.duration(240)} style={styles.planContainer}>
          <View style={styles.planHero}>
            <Text style={styles.planHeadline}>{plan.focusHeadline}</Text>
            <Text style={styles.planSummary}>{plan.summary}</Text>
            <Text style={styles.principleText}>
              Guiding principle: {plan.strategicPrinciple}
            </Text>
          </View>

          <View style={styles.actionsList}>
            {plan.actions.map((item, idx) => (
              <View key={item.title} style={styles.actionCard}>
                <View style={styles.actionHeader}>
                  <View style={styles.stepBadge}>
                    <Text style={styles.stepBadgeText}>{idx + 1}</Text>
                  </View>
                  <Text style={styles.actionTitle}>{item.title}</Text>
                </View>
                <Text style={styles.actionRationale}>{item.rationale}</Text>
                <View style={styles.firstMoveBox}>
                  <Text style={styles.firstMoveLabel}>First Move</Text>
                  <Text style={styles.firstMoveText}>{item.firstMove}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.insightStrip}>
            <Text style={styles.insightLabel}>REFRAMING YOUR CHALLENGE</Text>
            <Text style={styles.insightBody}>{plan.challengeReframe}</Text>
          </View>

          <View style={styles.insightStrip}>
            <Text style={styles.insightLabel}>WEEKLY MOMENTUM HABIT</Text>
            <Text style={styles.insightBody}>{plan.weeklyHabit}</Text>
            <Text style={styles.skillNote}>{plan.skillPracticeNote}</Text>
          </View>

          <Text style={styles.disclaimer}>{plan.disclaimer}</Text>

          <Pressable
            onPress={() => {
              setPlan(null);
              setIsOpen(true);
            }}
            accessibilityRole="button"
            style={({ pressed }) => [styles.refineBtn, pressed && styles.pressed]}>
            <SymbolView
              name={{ ios: 'arrow.counterclockwise', android: 'refresh', web: 'refresh' }}
              size={14}
              tintColor={MinimalPalette.blueDeep}
            />
            <Text style={styles.refineBtnText}>Refine My Answers</Text>
          </Pressable>
        </Animated.View>
      ) : null}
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
  cardActive: {
    borderColor: MinimalPalette.blueLight,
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
    lineHeight: 20,
  },
  launchButton: {
    height: 50,
    borderRadius: 14,
    backgroundColor: MinimalPalette.bluePrimary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  launchButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  form: {
    gap: 20,
    paddingTop: 4,
  },
  questionBlock: {
    gap: 10,
  },
  questionNumber: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  questionPrompt: {
    color: MinimalPalette.ink,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
  },
  chipSelected: {
    backgroundColor: MinimalPalette.blueSoft,
    borderColor: MinimalPalette.bluePrimary,
  },
  chipText: {
    color: MinimalPalette.ink,
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: MinimalPalette.blueDeep,
  },
  focusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  focusOption: {
    width: '48%',
    minWidth: 135,
    flexGrow: 1,
    padding: 12,
    borderRadius: 14,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 3,
  },
  focusOptionSelected: {
    backgroundColor: MinimalPalette.blueSoft,
    borderColor: MinimalPalette.bluePrimary,
  },
  focusLabel: {
    color: MinimalPalette.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  focusLabelSelected: {
    color: MinimalPalette.blueDeep,
  },
  focusSub: {
    color: MinimalPalette.inkSecondary,
    fontSize: 12,
    lineHeight: 16.5,
  },
  input: {
    height: 46,
    borderRadius: 12,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    paddingHorizontal: 13,
    fontSize: 14,
    color: MinimalPalette.ink,
  },
  errorText: {
    color: MinimalPalette.dangerText,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
  formActions: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryBtn: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    backgroundColor: MinimalPalette.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  primaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: MinimalPalette.bluePrimary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '700',
  },
  planContainer: {
    gap: 14,
  },
  planHero: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: MinimalPalette.blueSoft,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    gap: 6,
  },
  planHeadline: {
    color: MinimalPalette.blueDeep,
    fontSize: 17,
    fontWeight: '800',
  },
  planSummary: {
    color: MinimalPalette.ink,
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '500',
  },
  principleText: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 2,
  },
  actionsList: {
    gap: 10,
  },
  actionCard: {
    borderRadius: 16,
    padding: 15,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 8,
  },
  actionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: MinimalPalette.bluePrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  actionTitle: {
    flex: 1,
    color: MinimalPalette.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  actionRationale: {
    color: MinimalPalette.inkSecondary,
    fontSize: 13.5,
    lineHeight: 19.5,
  },
  firstMoveBox: {
    borderRadius: 12,
    padding: 11,
    backgroundColor: MinimalPalette.surface,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    gap: 3,
  },
  firstMoveLabel: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  firstMoveText: {
    color: MinimalPalette.ink,
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '500',
  },
  insightStrip: {
    borderRadius: 15,
    padding: 14,
    backgroundColor: MinimalPalette.surfaceMuted,
    borderWidth: 1,
    borderColor: MinimalPalette.border,
    gap: 5,
  },
  insightLabel: {
    color: MinimalPalette.bluePrimary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  insightBody: {
    color: MinimalPalette.ink,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  skillNote: {
    color: MinimalPalette.inkSecondary,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 2,
  },
  disclaimer: {
    color: MinimalPalette.inkMuted,
    fontSize: 12.5,
    lineHeight: 18,
  },
  refineBtn: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: MinimalPalette.blueLight,
    backgroundColor: MinimalPalette.blueSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  refineBtnText: {
    color: MinimalPalette.blueDeep,
    fontSize: 13.5,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.78,
  },
});

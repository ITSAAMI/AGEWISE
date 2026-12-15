import type { ComponentProps } from 'react';
import type { SymbolView } from 'expo-symbols';

export type CrossPlatformSymbol = ComponentProps<typeof SymbolView>['name'];

export type GenerationId =
  | 'greatest'
  | 'silent'
  | 'boomers'
  | 'gen-x'
  | 'millennials'
  | 'gen-z'
  | 'gen-alpha'
  | 'gen-beta';

export type LifeStageId =
  | 'childhood'
  | 'teenage'
  | 'emerging-adulthood'
  | 'early-adulthood'
  | 'established-adulthood'
  | 'midlife'
  | 'later-adulthood'
  | 'senior-years';

export type EvidenceType =
  | 'demographic-research'
  | 'cohort-observation'
  | 'editorial-guidance'
  | 'personalized-answers';

export type TipCategoryId =
  | 'career'
  | 'education'
  | 'financial'
  | 'technology'
  | 'personal'
  | 'relationships'
  | 'health';

export interface DateOfBirthInput {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

export interface ExactAge {
  years: number;
  months: number;
  days: number;
  totalDaysLived: number;
  daysUntilNextBirthday: number;
  nextAge: number;
  isBirthdayToday: boolean;
}

export interface GenerationThemeTokens {
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  gradient: string;
  surfaceTint: string;
  badgeBg: string;
  badgeText: string;
}

export interface GenerationVisualIdentity {
  displayFontStyle: 'sans' | 'serif' | 'rounded';
  emblemSymbol: CrossPlatformSymbol;
  eraTagline: string;
  light: GenerationThemeTokens;
  dark: GenerationThemeTokens;
}

export interface GenerationBoundaryConfig {
  id: GenerationId;
  name: string;
  shortName: string;
  startYear: number;
  endYear: number;
  isProjected?: boolean;
  isPrimaryTableEntry: boolean;
}

export interface GenerationalCharacteristicsData {
  culturalInfluences: string[];
  technologyExposure: string[];
  communicationPreferences: string[];
  socialTrends: string[];
  learningAndWork: string[];
}

export interface StrengthsAndChallengesData {
  potentialStrengths: string[];
  commonChallenges: string[];
  growthOpportunities: string[];
  possibleBlindSpots: string[];
}

export interface GenerationProfile extends GenerationBoundaryConfig {
  introduction: string;
  historicalContext: string;
  boundaryContext: string;
  visual: GenerationVisualIdentity;
  characteristics: GenerationalCharacteristicsData;
  strengthsAndChallenges: StrengthsAndChallengesData;
  cohortFocusNote: string;
  cohortTipEnhancements: Partial<Record<TipCategoryId, string>>;
}

export interface BoundaryProximityNote {
  isNearBoundary: boolean;
  adjacentGenerationName: string | null;
  cuspLabel: string | null;
  explanation: string;
}

export interface TipItem {
  categoryId: TipCategoryId;
  categoryLabel: string;
  icon: CrossPlatformSymbol;
  headline: string;
  guidance: string;
  cohortContextNote?: string;
}

export interface NextStepAction {
  id: string;
  title: string;
  detail: string;
  timeframe: string;
}

export interface LifeStageProfile {
  id: LifeStageId;
  name: string;
  ageRangeLabel: string;
  minAge: number;
  maxAge: number | null;
  isChildMode: boolean;
  summary: string;
  keyThemes: string[];
  flexibilityNote: string;
  tips: TipItem[];
  nextSteps: NextStepAction[];
}

export type FocusAreaId =
  | 'education'
  | 'career'
  | 'business'
  | 'personal-development';

export interface DecisionQuestionnaireInput {
  goals: string[];
  customGoal: string;
  focusArea: FocusAreaId;
  skillToImprove: string;
  biggestChallenge: string;
}

export interface DecisionActionItem {
  title: string;
  rationale: string;
  firstMove: string;
}

export interface DecisionPlan {
  focusHeadline: string;
  summary: string;
  strategicPrinciple: string;
  actions: DecisionActionItem[];
  weeklyHabit: string;
  skillPracticeNote: string;
  challengeReframe: string;
  disclaimer: string;
}

export interface DiscoveryResultData {
  dob: DateOfBirthInput;
  formattedDob: string;
  calculatedAt: Date;
  age: ExactAge;
  generation: GenerationProfile;
  boundaryNote: BoundaryProximityNote;
  lifeStage: LifeStageProfile;
  tips: TipItem[];
  nextSteps: NextStepAction[];
}

export interface ResearchSource {
  id: string;
  organization: string;
  title: string;
  description: string;
  url: `https://${string}`;
}

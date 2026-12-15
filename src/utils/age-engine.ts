import { GENERATION_BOUNDARIES, GENERATIONS_BY_ID } from '@/data/generations';
import { LIFE_STAGES } from '@/data/life-stages';
import { buildPersonalizedTips } from '@/data/recommendations';
import type {
  BoundaryProximityNote,
  DateOfBirthInput,
  DiscoveryResultData,
  ExactAge,
  GenerationBoundaryConfig,
  GenerationProfile,
  LifeStageProfile,
} from '@/types/agewise';

export const MIN_SUPPORTED_YEAR = 1901;

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, month: number): number {
  if (month < 1 || month > 12) return 31;
  const days = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return days[month - 1];
}

export interface DateValidationResult {
  isValid: boolean;
  error?: string;
  dob?: DateOfBirthInput;
}

/**
 * Strictly validates calendar correctness, range bounds, and rejects future dates.
 */
export function validateDateOfBirth(
  yearInput: number | string,
  monthInput: number | string,
  dayInput: number | string,
  referenceDate: Date = new Date()
): DateValidationResult {
  const yearStr = String(yearInput).trim();
  const monthStr = String(monthInput).trim();
  const dayStr = String(dayInput).trim();

  if (!yearStr || !monthStr || !dayStr) {
    return { isValid: false, error: 'Please enter your birth month, day, and 4-digit year.' };
  }

  if (!/^\d{4}$/.test(yearStr)) {
    return { isValid: false, error: 'Enter a valid 4-digit birth year (e.g., 1995).' };
  }

  if (!/^\d{1,2}$/.test(monthStr) || !/^\d{1,2}$/.test(dayStr)) {
    return { isValid: false, error: 'Please enter numeric values for month and day.' };
  }

  const year = Number.parseInt(yearStr, 10);
  const month = Number.parseInt(monthStr, 10);
  const day = Number.parseInt(dayStr, 10);

  if (month < 1 || month > 12) {
    return { isValid: false, error: 'Month must be between 1 (January) and 12 (December).' };
  }

  if (year < MIN_SUPPORTED_YEAR) {
    return {
      isValid: false,
      error: `Please enter a birth year of ${MIN_SUPPORTED_YEAR} or later.`,
    };
  }

  const maxDay = getDaysInMonth(year, month);
  if (day < 1 || day > maxDay) {
    const monthName = MONTH_NAMES[month - 1];
    if (month === 2 && day === 29 && !isLeapYear(year)) {
      return {
        isValid: false,
        error: `${year} was not a leap year, so February had 28 days.`,
      };
    }
    return {
      isValid: false,
      error: `${monthName} ${year} has ${maxDay} days. Please enter a valid day.`,
    };
  }

  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const dobDate = new Date(year, month - 1, day);

  if (dobDate.getTime() > today.getTime()) {
    return {
      isValid: false,
      error: 'Date of birth cannot be in the future. Please choose today or an earlier date.',
    };
  }

  return {
    isValid: true,
    dob: { year, month, day },
  };
}

/**
 * Computes true calendar age (years, months, days), total days lived,
 * and next birthday countdown (accurately supporting leap-day Feb 29 birthdays).
 */
export function calculateExactAge(
  dob: DateOfBirthInput,
  referenceDate: Date = new Date()
): ExactAge {
  const refYear = referenceDate.getFullYear();
  const refMonth = referenceDate.getMonth() + 1; // 1-12
  const refDay = referenceDate.getDate();

  const isLeapDayBirthday = dob.month === 2 && dob.day === 29;
  const birthdayDayInYear = (targetYear: number): number =>
    isLeapDayBirthday && !isLeapYear(targetYear) ? 28 : dob.day;

  const effectiveDobDayThisMonth =
    refMonth === dob.month ? birthdayDayInYear(refYear) : dob.day;

  let years = refYear - dob.year;
  let months = refMonth - dob.month;
  let days = refDay - effectiveDobDayThisMonth;

  if (days < 0) {
    months -= 1;
    const prevMonth = refMonth === 1 ? 12 : refMonth - 1;
    const prevMonthYear = refMonth === 1 ? refYear - 1 : refYear;
    const daysInPrevMonth = getDaysInMonth(prevMonthYear, prevMonth);
    const anchorDay = Math.min(dob.day, daysInPrevMonth);
    days = daysInPrevMonth - anchorDay + refDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const dobUtc = Date.UTC(dob.year, dob.month - 1, dob.day);
  const refUtc = Date.UTC(refYear, refMonth - 1, refDay);
  const totalDaysLived = Math.max(0, Math.round((refUtc - dobUtc) / 86_400_000));

  const isBirthdayToday =
    refMonth === dob.month && refDay === birthdayDayInYear(refYear);

  let nextBirthdayYear = refYear;
  let nextBirthdayUtc = Date.UTC(
    nextBirthdayYear,
    dob.month - 1,
    birthdayDayInYear(nextBirthdayYear)
  );

  if (nextBirthdayUtc < refUtc) {
    nextBirthdayYear += 1;
    nextBirthdayUtc = Date.UTC(
      nextBirthdayYear,
      dob.month - 1,
      birthdayDayInYear(nextBirthdayYear)
    );
  }

  const daysUntilNextBirthday = isBirthdayToday
    ? 0
    : Math.round((nextBirthdayUtc - refUtc) / 86_400_000);

  return {
    years,
    months,
    days,
    totalDaysLived,
    daysUntilNextBirthday,
    nextAge: isBirthdayToday ? years : years + 1,
    isBirthdayToday,
  };
}

export function classifyGeneration(
  birthYear: number,
  boundaries: GenerationBoundaryConfig[] = GENERATION_BOUNDARIES
): GenerationProfile {
  const matched = boundaries.find(
    (entry) => birthYear >= entry.startYear && birthYear <= entry.endYear
  );

  if (matched) {
    return GENERATIONS_BY_ID[matched.id];
  }

  if (birthYear < boundaries[0].startYear) {
    return GENERATIONS_BY_ID.greatest;
  }

  return GENERATIONS_BY_ID['gen-beta'];
}

const CUSP_LABELS: Record<string, string> = {
  'silent:boomers': 'Postwar Transition Cusp',
  'boomers:gen-x': 'Generation Jones Cusp',
  'gen-x:millennials': 'Xennial Micro-Cohort',
  'millennials:gen-z': 'Zillennial Micro-Cohort',
  'gen-z:gen-alpha': 'Zalpha Transition Zone',
  'gen-alpha:gen-beta': 'Alpha–Beta Transition Zone',
};

/**
 * Evaluates whether a birth year sits near a generational boundary (±2 years)
 * and always reinforces that demographic boundaries are working conventions.
 */
export function getBoundaryProximityNote(
  birthYear: number,
  generation: GenerationProfile,
  boundaries: GenerationBoundaryConfig[] = GENERATION_BOUNDARIES
): BoundaryProximityNote {
  const index = boundaries.findIndex((b) => b.id === generation.id);
  const prevCohort = index > 0 ? boundaries[index - 1] : null;
  const nextCohort = index >= 0 && index < boundaries.length - 1 ? boundaries[index + 1] : null;

  const distanceToStart = birthYear - generation.startYear;
  const distanceToEnd = generation.endYear - birthYear;

  if (prevCohort && distanceToStart >= 0 && distanceToStart <= 2) {
    const key = `${prevCohort.id}:${generation.id}`;
    const cuspLabel = CUSP_LABELS[key] ?? `${prevCohort.shortName}–${generation.shortName} Cusp`;
    return {
      isNearBoundary: true,
      adjacentGenerationName: prevCohort.name,
      cuspLabel,
      explanation: `Born in ${birthYear}, you sit right near the boundary between ${prevCohort.name} (${prevCohort.startYear}–${prevCohort.endYear}) and ${generation.name} (${generation.startYear}–${generation.endYear}). Because demographic cutoffs vary by a few years across researchers, it is very common to relate to both eras.`,
    };
  }

  if (nextCohort && distanceToEnd >= 0 && distanceToEnd <= 2) {
    const key = `${generation.id}:${nextCohort.id}`;
    const cuspLabel = CUSP_LABELS[key] ?? `${generation.shortName}–${nextCohort.shortName} Cusp`;
    return {
      isNearBoundary: true,
      adjacentGenerationName: nextCohort.name,
      cuspLabel,
      explanation: `Born in ${birthYear}, you sit near the transition between ${generation.name} (${generation.startYear}–${generation.endYear}) and ${nextCohort.name} (${nextCohort.startYear}–${nextCohort.endYear}). Demographic boundaries are working conventions rather than strict lines, so overlapping cultural touchstones are completely normal.`,
    };
  }

  return {
    isNearBoundary: false,
    adjacentGenerationName: null,
    cuspLabel: null,
    explanation: generation.boundaryContext,
  };
}

export function classifyLifeStage(ageInYears: number): LifeStageProfile {
  const safeAge = Math.max(0, ageInYears);
  const matched = LIFE_STAGES.find(
    (stage) => safeAge >= stage.minAge && (stage.maxAge === null || safeAge <= stage.maxAge)
  );
  return matched ?? LIFE_STAGES[LIFE_STAGES.length - 1];
}

export function formatBirthDate(dob: DateOfBirthInput): string {
  const monthName = MONTH_NAMES[dob.month - 1] ?? '';
  return `${monthName} ${dob.day}, ${dob.year}`;
}

export function formatYearRange(gen: GenerationBoundaryConfig): string {
  return gen.isProjected
    ? `${gen.startYear}–${gen.endYear} (projected)`
    : `${gen.startYear}–${gen.endYear}`;
}

export function buildDiscoveryResult(
  dob: DateOfBirthInput,
  referenceDate: Date = new Date()
): DiscoveryResultData {
  const age = calculateExactAge(dob, referenceDate);
  const generation = classifyGeneration(dob.year);
  const boundaryNote = getBoundaryProximityNote(dob.year, generation);
  const lifeStage = classifyLifeStage(age.years);
  const tips = buildPersonalizedTips(lifeStage, generation);

  return {
    dob,
    formattedDob: formatBirthDate(dob),
    calculatedAt: referenceDate,
    age,
    generation,
    boundaryNote,
    lifeStage,
    tips,
    nextSteps: lifeStage.nextSteps,
  };
}

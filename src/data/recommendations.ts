import type {
  DecisionActionItem,
  DecisionPlan,
  DecisionQuestionnaireInput,
  FocusAreaId,
  GenerationProfile,
  LifeStageProfile,
  TipItem,
} from '@/types/agewise';

export interface QuestionnairePresetOptions {
  goalOptions: string[];
  focusOptions: { id: FocusAreaId; label: string; subtitle: string }[];
  skillOptions: string[];
  challengeOptions: string[];
}

export function getQuestionnaireOptions(isChildMode: boolean): QuestionnairePresetOptions {
  if (isChildMode) {
    return {
      goalOptions: [
        'Get stronger at reading or school',
        'Learn a creative hobby (art, music, building)',
        'Make new friends & teamwork',
        'Try coding, science, or puzzles',
        'Play sports & stay active',
      ],
      focusOptions: [
        { id: 'education', label: 'School & Learning', subtitle: 'Reading, math, curiosity & study fun' },
        { id: 'career', label: 'Exploring Interests', subtitle: 'Trying new hobbies & future ideas' },
        { id: 'business', label: 'Creative Projects', subtitle: 'Making, inventing & building things' },
        { id: 'personal-development', label: 'Confidence & Habits', subtitle: 'Friendships, patience & kindness' },
      ],
      skillOptions: [
        'Reading & storytelling',
        'Focus & finishing homework',
        'Drawing, music, or making',
        'Problem-solving & puzzles',
        'Speaking up & teamwork',
      ],
      challengeOptions: [
        'Getting distracted by screens or games',
        'Feeling stuck when something is hard',
        'Feeling shy around new people',
        'Managing homework and playtime',
      ],
    };
  }

  return {
    goalOptions: [
      'Advance or pivot my career',
      'Build stronger financial security',
      'Master a high-value skill',
      'Launch a project or business',
      'Improve health, focus & daily balance',
      'Deepen meaningful relationships',
    ],
    focusOptions: [
      { id: 'education', label: 'Education', subtitle: 'Courses, mastery & deep study' },
      { id: 'career', label: 'Career', subtitle: 'Growth, leadership & positioning' },
      { id: 'business', label: 'Business', subtitle: 'Ventures, clients & independence' },
      { id: 'personal-development', label: 'Personal Growth', subtitle: 'Habits, clarity & wellbeing' },
    ],
    skillOptions: [
      'Communication & persuasion',
      'AI & modern technical fluency',
      'Deep focus & time management',
      'Financial planning & investing',
      'Leadership & decision-making',
      'Writing, design, or building',
    ],
    challengeOptions: [
      'Too many options & unclear direction',
      'Limited time or low consistent energy',
      'Procrastination or perfectionism',
      'Financial pressure or uncertainty',
      'Feeling behind or comparing with others',
    ],
  };
}

/**
 * Merges life-stage tips with subtle generation-context notes (never overwriting
 * child-safe guidance with adult concepts).
 */
export function buildPersonalizedTips(
  lifeStage: LifeStageProfile,
  generation: GenerationProfile
): TipItem[] {
  return lifeStage.tips.map((tip) => {
    const cohortNote = generation.cohortTipEnhancements[tip.categoryId];
    return {
      ...tip,
      cohortContextNote:
        lifeStage.isChildMode && (tip.categoryId === 'career' || tip.categoryId === 'financial')
          ? undefined
          : cohortNote,
    };
  });
}

const FOCUS_STRATEGIES: Record<
  FocusAreaId,
  {
    adultHeadline: string;
    childHeadline: string;
    principle: string;
    childPrinciple: string;
    baseActions: DecisionActionItem[];
    childActions: DecisionActionItem[];
  }
> = {
  education: {
    adultHeadline: 'Structured Learning & Mastery Plan',
    childHeadline: 'Curious Learner & Family Study Plan',
    principle:
      'Replace passive consumption with active application: study one concept, build one small output, and review weekly.',
    childPrinciple:
      'Curiosity grows fastest when learning feels like exploration—short focused sessions plus hands-on practice beat long boring drills.',
    baseActions: [
      {
        title: 'Define one concrete 6-week learning outcome',
        rationale: 'A tangible deliverable keeps study focused and measurable rather than drifting across endless tutorials.',
        firstMove: 'Write down one project, exam milestone, or portfolio piece you will finish 6 weeks from today.',
      },
      {
        title: 'Use active recall and deliberate feedback loops',
        rationale: 'Testing yourself and teaching concepts in your own words accelerates retention far beyond highlighting notes.',
        firstMove: 'End each study block by summarizing 3 key takeaways from memory on a blank page.',
      },
    ],
    childActions: [
      {
        title: 'Turn study into a 20-minute adventure',
        rationale: 'Short, focused bursts with a fun break afterward make learning enjoyable and easier to remember.',
        firstMove: 'Pick one topic with a parent or teacher, spend 20 distraction-free minutes on it, then explain what you learned out loud.',
      },
      {
        title: 'Celebrate effort and tricky questions',
        rationale: 'Noticing when you kept trying builds lasting confidence more than getting everything right immediately.',
        firstMove: 'Share one tricky thing you figured out at dinner each evening.',
      },
    ],
  },
  career: {
    adultHeadline: 'High-Leverage Career Progression Plan',
    childHeadline: 'Interest Discovery & Future Curiosity Plan',
    principle:
      'Careers accelerate when you pair visible problem-solving with real human relationships and clear skill positioning.',
    childPrinciple:
      'At this stage, the best preparation is trying different activities and noticing what makes you curious and proud.',
    baseActions: [
      {
        title: 'Build a proof-of-impact log',
        rationale: 'Clear evidence of problems you solved builds confidence in interviews, reviews, and career pivots.',
        firstMove: 'Start a simple document listing 3 wins, metrics, or projects you influenced over the last quarter.',
      },
      {
        title: 'Create intentional mentor and peer touchpoints',
        rationale: 'Most pivotal career opportunities emerge from trusted relationships rather than cold applications alone.',
        firstMove: 'Reach out to one person whose work you respect with one thoughtful, specific question this week.',
      },
    ],
    childActions: [
      {
        title: 'Try a "Mini Explorer" activity each week',
        rationale: 'Trying art, building, nature, music, or science shows what sparks genuine excitement.',
        firstMove: 'Choose one topic you are curious about and explore a library book or hands-on project about it with family.',
      },
      {
        title: 'Interview someone with an interesting job',
        rationale: 'Hearing real stories from adults around you makes the world feel full of possibilities.',
        firstMove: 'Ask a family member, neighbor, or teacher what they love most about what they do.',
      },
    ],
  },
  business: {
    adultHeadline: 'Focused Venture & Value-Creation Plan',
    childHeadline: 'Young Maker & Creative Builder Plan',
    principle:
      'Small real-world experiments with genuine feedback beat months of private overplanning.',
    childPrinciple:
      'Building small projects—crafts, stories, games, or lemonade-stand ideas with family—teaches creativity and follow-through.',
    baseActions: [
      {
        title: 'Validate one real customer problem before scaling',
        rationale: 'Talking directly to potential users prevents building features nobody wants.',
        firstMove: 'Speak with 5 people in your target audience this week and ask about their biggest frustration—listen more than you pitch.',
      },
      {
        title: 'Ship a minimal test offer within 14 days',
        rationale: 'Real feedback from a simple first version reveals what to refine far faster than a polished slide deck.',
        firstMove: 'Define the smallest useful version you can share with 3 early testers and set a date to deliver it.',
      },
    ],
    childActions: [
      {
        title: 'Sketch and build a weekend invention',
        rationale: 'Turning an idea in your head into something real builds creative problem-solving skills.',
        firstMove: 'Draw a quick plan for a comic book, cardboard creation, or simple game and build Version 1 this weekend.',
      },
      {
        title: 'Share your creation and ask what people like',
        rationale: 'Showing your work to family or friends helps you practice pride and taking helpful ideas.',
        firstMove: 'Present your finished project to family and ask one question: "What would make Version 2 even cooler?"',
      },
    ],
  },
  'personal-development': {
    adultHeadline: 'Intentional Habits & Clarity Plan',
    childHeadline: 'Confidence, Kindness & Strong Habits Plan',
    principle:
      'Sustainable personal growth comes from designing small daily defaults aligned with your values, not chasing perfection.',
    childPrinciple:
      'Small daily habits—like being kind, trying again, and getting good sleep—grow into superpowers over time.',
    baseActions: [
      {
        title: 'Narrow your focus to one keystone habit for 30 days',
        rationale: 'Trying to overhaul five habits at once creates friction; one keystone habit lifts energy across every area.',
        firstMove: 'Choose a 15-minute daily anchor (sleep wind-down, movement, journaling, or deep focus) and attach it to an existing routine.',
      },
      {
        title: 'Run a 10-minute weekly reflection',
        rationale: 'Brief reflection closes the gap between intention and reality without harsh self-criticism.',
        firstMove: 'Each Sunday, note one win, one friction point, and one small adjustment for the coming week.',
      },
    ],
    childActions: [
      {
        title: 'Build a "Try Again" habit tracker',
        rationale: 'Tracking small wins visually makes building good habits feel like a fun game.',
        firstMove: 'Pick one daily habit—like reading, tidying up, or practicing a hobby—and celebrate every day you complete it.',
      },
      {
        title: 'Practice a calm-down toolkit',
        rationale: 'Knowing how to pause and breathe when frustrated helps with friendships, school, and tough challenges.',
        firstMove: 'Practice 3 slow deep breaths or taking a 2-minute stretch break whenever a task feels frustrating.',
      },
    ],
  },
};

function buildChallengeReframe(challenge: string, isChildMode: boolean): string {
  const lower = challenge.toLowerCase();

  if (lower.includes('distract') || lower.includes('screen') || lower.includes('procrastin')) {
    return isChildMode
      ? 'Instead of fighting willpower, set a friendly timer and keep tablets or phones in another room while you work or play—then enjoy screen time guilt-free afterward.'
      : 'Friction beats willpower: lower the barrier to starting (a 10-minute starter sprint) and raise the barrier to distraction (phone out of reach, notifications silenced).';
  }
  if (lower.includes('direction') || lower.includes('option') || lower.includes('unclear')) {
    return 'Clarity usually arrives through small experiments, not endless thinking. Commit to one 30-day direction to gather real evidence, knowing you can adjust afterward.';
  }
  if (lower.includes('time') || lower.includes('energy') || lower.includes('homework')) {
    return isChildMode
      ? 'Start with the hardest 15 minutes right after a healthy snack and short break so the rest of your afternoon feels light and fun.'
      : 'Protect your highest-energy 60–90 minutes first thing for your #1 priority, and consciously scale down or defer two low-impact obligations this week.';
  }
  if (lower.includes('financ') || lower.includes('money')) {
    return 'Reduce anxiety by turning vague money worry into clear numbers: map core monthly expenses, protect a starter cash buffer, and pair modest savings with skill-driven income growth.';
  }
  if (lower.includes('compar') || lower.includes('behind') || lower.includes('shy') || lower.includes('stuck')) {
    return isChildMode
      ? 'Everyone learns at a slightly different speed—taking one tiny brave step today matters far more than comparing yourself with anyone else.'
      : 'Comparison measures your behind-the-scenes against someone else’s highlight reel. Measure progress against where you were 90 days ago and focus on your next controllable step.';
  }

  return `Break "${challenge}" into one controllable piece you can test this week—momentum grows quickly once an abstract hurdle becomes a concrete 15-minute step.`;
}

export function generateDecisionPlan(
  input: DecisionQuestionnaireInput,
  lifeStage: LifeStageProfile,
  generation: GenerationProfile
): DecisionPlan {
  const strategy = FOCUS_STRATEGIES[input.focusArea];
  const isChild = lifeStage.isChildMode;

  const combinedGoals = [
    ...input.goals,
    ...(input.customGoal.trim() ? [input.customGoal.trim()] : []),
  ];
  const primaryGoalText =
    combinedGoals.length > 0
      ? combinedGoals.slice(0, 2).join(' and ')
      : isChild
        ? 'building joyful learning and curiosity habits'
        : 'steady, meaningful personal progress';

  const skillText = input.skillToImprove.trim() || (isChild ? 'curiosity and focus' : 'clear decision-making');
  const challengeText =
    input.biggestChallenge.trim() || (isChild ? 'staying focused when something is tricky' : 'maintaining consistent momentum');

  const baseActions = isChild ? strategy.childActions : strategy.baseActions;
  const tailoredSkillAction: DecisionActionItem = {
    title: `Deliberate practice for ${skillText}`,
    rationale: isChild
      ? `Practicing ${skillText} a little bit several times a week builds real confidence quickly.`
      : `Dedicated, distraction-free repetition in ${skillText} directly supports your goal of ${primaryGoalText.toLowerCase()}.`,
    firstMove: isChild
      ? `Spend 15 minutes three times this week practicing ${skillText} with a fun project or family helper.`
      : `Schedule three 30-minute practice blocks this week dedicated strictly to ${skillText}, ending each with one tangible note or output.`,
  };

  const weeklyHabit = isChild
    ? `3x per week: 15 minutes on "${skillText}" + a fun family check-in on what you discovered.`
    : `Protect 3 focused 30–45 minute blocks weekly for "${skillText}" and review progress every Sunday for 10 minutes.`;

  return {
    focusHeadline: isChild ? strategy.childHeadline : strategy.adultHeadline,
    summary: isChild
      ? `Built for ${lifeStage.name} (${lifeStage.ageRangeLabel}) around your focus on ${primaryGoalText.toLowerCase()}.`
      : `Tailored around your stated priorities—${primaryGoalText.toLowerCase()}—within your current ${lifeStage.name.toLowerCase()} chapter and ${generation.shortName} context.`,
    strategicPrinciple: isChild ? strategy.childPrinciple : strategy.principle,
    actions: [...baseActions, tailoredSkillAction],
    weeklyHabit,
    skillPracticeNote: isChild
      ? `Target skill: ${skillText}. Keep it playful and ask for feedback from a parent, coach, or teacher.`
      : `Target skill: ${skillText}. Combine your ${generation.shortName} adaptability with structured feedback from someone one step ahead.`,
    challengeReframe: buildChallengeReframe(challengeText, isChild),
    disclaimer:
      'Your birth date never defines your personality, limits, or future. This action plan is generated directly from the goals, focus area, skill, and challenge you shared—use what fits your real life and adapt the rest.',
  };
}

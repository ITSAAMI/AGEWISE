import type { LifeStageProfile } from '@/types/agewise';

const SHARED_FLEXIBILITY_NOTE =
  'Life-stage ranges are approximate developmental markers. Education paths, health, culture, family responsibilities, and personal goals vary widely from person to person.';

export const LIFE_STAGES: LifeStageProfile[] = [
  {
    id: 'childhood',
    name: 'Childhood',
    ageRangeLabel: 'Ages 0–12',
    minAge: 0,
    maxAge: 12,
    isChildMode: true,
    summary:
      'A foundational chapter centered on curiosity, play, early learning, emotional safety, and discovering how the world works alongside supportive adults and family.',
    keyThemes: [
      'Playful curiosity & imagination',
      'Foundational reading, language & curiosity',
      'Healthy sleep, movement & screen balance',
      'Kindness, empathy & family routines',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Curiosity & Exploration',
        icon: { ios: 'binoculars.fill', android: 'explore', web: 'explore' },
        headline: 'Explore many interests without pressure',
        guidance:
          'Try hands-on hobbies—building blocks, drawing, nature walks, music, simple science kits, or cooking with family—to notice what sparks excitement.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Education & Learning',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Make reading and asking questions daily habits',
        guidance:
          'Reading stories together (or independently for 15–20 minutes a day) and celebrating effort over perfection builds lifelong curiosity and confidence.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Money Basics (Family-Guided)',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Learn Save, Spend, and Share jars',
        guidance:
          'With parents or guardians, practice simple choices—like saving small allowance coins toward a favorite book or toy—to understand patience and value.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Healthy Digital Skills',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Create with screens instead of only scrolling',
        guidance:
          'Keep device use balanced with family-agreed limits, and choose creative activities like drawing apps, educational games, or beginner coding puzzles.',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Growth',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Practice naming feelings and trying again',
        guidance:
          'Learning words for frustration, pride, or nervousness—and noticing that mistakes help brains grow—builds strong emotional confidence.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Family & Friendships',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Practice sharing, listening, and teamwork',
        guidance:
          'Board games, team play, and helping with age-appropriate family chores strengthen empathy, patience, and lasting friendships.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Play',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Prioritize outdoor play, colorful foods, and good sleep',
        guidance:
          'Daily active play, consistent bedtimes away from bright screens, and trying new fruits and vegetables help growing minds and bodies thrive.',
      },
    ],
    nextSteps: [
      {
        id: 'child-1',
        title: 'Start a family curiosity notebook',
        detail: 'Write down 3 fun questions each week and explore the answers together through books or simple experiments.',
        timeframe: 'This week',
      },
      {
        id: 'child-2',
        title: 'Set a cozy daily reading routine',
        detail: 'Spend 15–20 minutes reading aloud or exploring picture/chapter books before bedtime.',
        timeframe: 'Daily',
      },
      {
        id: 'child-3',
        title: 'Build one screen-free creative project',
        detail: 'Try a puzzle, craft, LEGO build, recipe, or backyard nature scavenger hunt.',
        timeframe: 'This weekend',
      },
      {
        id: 'child-4',
        title: 'Agree on balanced screen rhythms',
        detail: 'Keep devices out of bedrooms at night and pick creative or educational apps together.',
        timeframe: 'Today',
      },
    ],
  },
  {
    id: 'teenage',
    name: 'Teenage Years',
    ageRangeLabel: 'Ages 13–17',
    minAge: 13,
    maxAge: 17,
    isChildMode: false,
    summary:
      'A pivotal stage of growing autonomy, identity exploration, deeper friendships, and building study, digital, and life habits that unlock future options.',
    keyThemes: [
      'Identity & independent judgment',
      'Learning how to learn effectively',
      'Healthy digital & social boundaries',
      'Sampling diverse skills & interests',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Career & Exploration',
        icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
        headline: 'Sample fields through small projects and clubs',
        guidance:
          'You do not need a permanent career locked in at 15. Join clubs, shadow adults whose work intrigues you, or try small creative or technical projects.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Education & Learning',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Build repeatable study systems over cramming',
        guidance:
          'Active recall, spaced practice, and teaching a concept out loud beat passive rereading—and reduce exam stress dramatically.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Financial Awareness',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Learn budgeting and compound growth early',
        guidance:
          'Practice splitting earned or gift money between spending and saving, and understand how compound interest works before entering adulthood.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Technology & Digital Skills',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Curate your feed and learn practical creation tools',
        guidance:
          'Audit notifications and social feeds so they energize rather than drain you, and build one maker skill (coding, design, writing, video editing, or spreadsheets).',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Development',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Build small promises you keep to yourself',
        guidance:
          'Confidence grows from action, not waiting to feel ready. Pick one daily habit—journaling, reading, or training—and protect the streak.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Relationships & Communication',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Choose friends who respect your values and goals',
        guidance:
          'Practice listening deeply, speaking honestly in person rather than only over text, and maintaining trust with mentors or supportive family members.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Lifestyle',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Protect 8–9 hours of sleep and consistent movement',
        guidance:
          'Teen brains grow rapidly during sleep. Charging your phone outside the bedroom and finding a sport or movement you genuinely enjoy pays off immediately.',
      },
    ],
    nextSteps: [
      {
        id: 'teen-1',
        title: 'Pick one 30-day curiosity project',
        detail: 'Build a small website, sketchbook, short film, fitness milestone, or reading goal to practice finishing what you start.',
        timeframe: 'This week',
      },
      {
        id: 'teen-2',
        title: 'Trim distracting notifications',
        detail: 'Turn off non-human push alerts and schedule one phone-free focus hour each afternoon.',
        timeframe: 'Today',
      },
      {
        id: 'teen-3',
        title: 'Ask one mentor or teacher a real question',
        detail: 'Learn how someone you admire chose their path and what skills mattered most to them.',
        timeframe: 'Within 2 weeks',
      },
      {
        id: 'teen-4',
        title: 'Track spending for two weeks',
        detail: 'Notice where pocket or part-time money goes and set a simple savings target.',
        timeframe: 'Starting today',
      },
    ],
  },
  {
    id: 'emerging-adulthood',
    name: 'Emerging Adulthood',
    ageRangeLabel: 'Ages 18–24',
    minAge: 18,
    maxAge: 24,
    isChildMode: false,
    summary:
      'A high-leverage season of transition, experimentation, and laying foundations—where skills, habits, mentorship, and early choices compound rapidly.',
    keyThemes: [
      'Transitioning to full independence',
      'Rapid skill acquisition & experimentation',
      'First career & financial foundations',
      'Intentional community & identity',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Career & Professional',
        icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
        headline: 'Optimize early roles for steep learning and strong mentors',
        guidance:
          'Seek environments where you get real feedback, build tangible portfolio work, and learn how teams solve customer problems—not just impressive titles.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Education & Learning',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Pair formal study with applied real-world projects',
        guidance:
          'Whether in university, trade school, or self-study, turn concepts into public projects, internships, or volunteer builds that prove capability.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Financial Awareness',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Build an emergency buffer and avoid high-interest debt',
        guidance:
          'Establish a simple monthly budget, save a starter emergency fund, learn how credit works, and start modest automated investing early so time does the heavy lifting.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Technology & Digital Skills',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Master durable digital fundamentals alongside AI tools',
        guidance:
          'Learn how to write clearly, analyze data, organize knowledge, and use AI workflows critically—always verifying outputs with your own reasoning.',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Development',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Design daily defaults instead of relying on motivation',
        guidance:
          'Simple morning, study/work, and weekly review habits outperform bursts of willpower and dramatically lower comparison anxiety.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Relationships & Communication',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Build peer circles and practice clear direct communication',
        guidance:
          'Invest in offline friendships, learn to handle disagreements calmly, and follow up thoughtfully with mentors and peers.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Lifestyle',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Lock in cooking basics, sleep regularity, and movement',
        guidance:
          'Learning 5 nutritious weeknight meals and a consistent 3x/week movement routine protects both energy and mental clarity.',
      },
    ],
    nextSteps: [
      {
        id: 'emerge-1',
        title: 'Write a 90-day skill sprint plan',
        detail: 'Choose one high-value skill, block 45 minutes 4 times a week, and build one shareable proof-of-work project.',
        timeframe: 'This week',
      },
      {
        id: 'emerge-2',
        title: 'Set up an automatic savings transfer',
        detail: 'Even a small recurring transfer on payday builds your financial cushion and habit automatically.',
        timeframe: 'Today',
      },
      {
        id: 'emerge-3',
        title: 'Reach out to 2 people working in a role you admire',
        detail: 'Send a concise, respectful message asking for a 15-minute informational chat.',
        timeframe: 'Within 10 days',
      },
      {
        id: 'emerge-4',
        title: 'Create a weekly Sunday 15-minute reset',
        detail: 'Review your top 3 priorities, calendar, and budget for the upcoming week.',
        timeframe: 'Weekly',
      },
    ],
  },
  {
    id: 'early-adulthood',
    name: 'Early Adulthood',
    ageRangeLabel: 'Ages 25–34',
    minAge: 25,
    maxAge: 34,
    isChildMode: false,
    summary:
      'A dynamic building phase focused on deepening craft, strengthening financial stability, clarifying values, and navigating major personal or career milestones.',
    keyThemes: [
      'Deepening domain mastery & leverage',
      'Long-term financial architecture',
      'Intentional relationships & boundaries',
      'Sustainable ambition over burnout',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Career & Professional',
        icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
        headline: 'Shift from broad execution to specialized ownership',
        guidance:
          'Document measurable outcomes you drive, develop one rare skill intersection, and practice communicating strategy clearly to decision-makers.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Education & Learning',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Choose just-in-time deep learning over random courses',
        guidance:
          'Focus learning hours directly on the next bottleneck in your career, business, or personal life—then immediately apply what you study.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Financial Awareness',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Automate wealth-building and guard against lifestyle creep',
        guidance:
          'Maintain 3–6 months of core expenses in reserve, review retirement/investment allocations annually, and align big fixed expenses with your real priorities.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Technology & Digital Skills',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Use automation and AI to reclaim deep-work time',
        guidance:
          'Build clean personal workflows for notes, scheduling, and repetitive tasks while protecting uninterrupted blocks for original thinking.',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Development',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Define success on your own timeline, not peers’ feeds',
        guidance:
          'Clarity on your top 3 personal values makes saying "no" to misaligned opportunities much easier and prevents scattered energy.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Relationships & Communication',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Schedule time for the relationships that matter most',
        guidance:
          'As schedules fill up, friendships and partnerships thrive on recurring rituals—weekly dinners, honest check-ins, and mutual support.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Lifestyle',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Treat strength, stress recovery, and preventive checkups as non-negotiable',
        guidance:
          'Building baseline cardiovascular and resistance training habits now establishes energy reserves for the decades ahead.',
      },
    ],
    nextSteps: [
      {
        id: 'early-1',
        title: 'Run a 30-minute career & impact audit',
        detail: 'List your top 3 accomplishments from the past 6 months and identify the single skill that would raise your leverage next.',
        timeframe: 'This week',
      },
      {
        id: 'early-2',
        title: 'Review fixed costs and savings rate',
        detail: 'Audit recurring subscriptions and confirm your emergency fund and long-term savings are automated.',
        timeframe: 'This month',
      },
      {
        id: 'early-3',
        title: 'Block two weekly deep-work sessions',
        detail: 'Protect 90-minute uninterrupted calendar blocks for your most important project.',
        timeframe: 'Starting Monday',
      },
      {
        id: 'early-4',
        title: 'Reconnect with a trusted friend or mentor',
        detail: 'Put a real catch-up on the calendar instead of waiting for a "less busy" month.',
        timeframe: 'This week',
      },
    ],
  },
  {
    id: 'established-adulthood',
    name: 'Established Adulthood',
    ageRangeLabel: 'Ages 35–44',
    minAge: 35,
    maxAge: 44,
    isChildMode: false,
    summary:
      'Often one of life’s fullest chapters—combining seasoned competence with overlapping responsibilities across work, family, community, and personal vitality.',
    keyThemes: [
      'Strategic leadership & selectivity',
      'Balancing competing demands sustainably',
      'Compounding financial & career assets',
      'Protecting health & personal renewal',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Career & Professional',
        icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
        headline: 'Multiply your impact through delegation and systems',
        guidance:
          'Focus on high-judgment decisions, mentoring teammates, and building repeatable systems rather than trying to carry every detail solo.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Education & Learning',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Invest in leadership, communication, and adjacent domains',
        guidance:
          'Learning across disciplines—finance, design, psychology, or emerging tech—sharpens strategic perspective and keeps work energizing.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Financial Awareness',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Stress-test long-term plans, insurance, and tax efficiency',
        guidance:
          'Review retirement pacing, appropriate protection coverage, and liquidity goals so big family or business decisions come from strength.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Technology & Digital Skills',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Adopt selective digital leverage without tool fatigue',
        guidance:
          'Pick a small stack of reliable productivity and AI tools that cut administrative overhead so you spend more time on strategy and people.',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Development',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Prune obligations to protect what genuinely matters',
        guidance:
          'An annual "stop-doing" list is often more transformative than adding new productivity hacks.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Relationships & Communication',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Protect undistracted presence with loved ones',
        guidance:
          'Short, phone-free moments of full attention strengthen partner, family, and close friendships far more than multitasking togetherness.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Lifestyle',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Anchor consistency in sleep, strength, and preventive labs',
        guidance:
          'Schedule annual checkups, prioritize resistance training and mobility, and build reliable stress-decompression habits.',
      },
    ],
    nextSteps: [
      {
        id: 'est-1',
        title: 'Write a 3-item "Stop Doing" list',
        detail: 'Identify three recurring low-value tasks or commitments you can delegate, automate, or gracefully decline.',
        timeframe: 'This week',
      },
      {
        id: 'est-2',
        title: 'Book annual health and financial reviews',
        detail: 'Put preventive checkups and a yearly savings/insurance review directly on the calendar.',
        timeframe: 'This month',
      },
      {
        id: 'est-3',
        title: 'Protect one weekly personal recharge block',
        detail: 'Reserve 2 hours for exercise, a hobby, or quiet reflection without work notifications.',
        timeframe: 'Weekly',
      },
      {
        id: 'est-4',
        title: 'Clarify your 3-year strategic goal',
        detail: 'Write one paragraph describing what thriving looks like in work, health, and relationships 3 years from now.',
        timeframe: 'This weekend',
      },
    ],
  },
  {
    id: 'midlife',
    name: 'Midlife',
    ageRangeLabel: 'Ages 45–59',
    minAge: 45,
    maxAge: 59,
    isChildMode: false,
    summary:
      'A season of deep earned perspective, recalibration, and purposeful stewardship—balancing peak expertise with meaningful reinvention and long-term vitality.',
    keyThemes: [
      'Wisdom, synthesis & mentorship',
      'Intentional second-half planning',
      'Long-term healthspan investment',
      'Values alignment & creative renewal',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Career & Professional',
        icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
        headline: 'Leverage pattern recognition into strategic or advisory work',
        guidance:
          'Your accumulated judgment is a rare asset—explore mentoring, portfolio careers, leadership renewal, or pivoting toward work aligned with deep values.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Education & Learning',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Stay boldly curious as a beginner in something new',
        guidance:
          'Learning a language, creative craft, instrument, or modern technology keeps cognitive agility high and refreshes daily curiosity.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Financial Awareness',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Map your future flexibility and retirement runway clearly',
        guidance:
          'Run concrete retirement cash-flow scenarios, reduce unnecessary debt, and clarify healthcare and family-support plans well in advance.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Technology & Digital Skills',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Pair seasoned judgment with modern AI and security habits',
        guidance:
          'Experiment with practical AI tools for research and writing while tightening password managers and two-factor authentication across accounts.',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Development',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Recalibrate around meaning rather than external expectations',
        guidance:
          'Midlife reflection is a strength, not a crisis—use it to design the rhythms, places, and pursuits you want for the next 25+ years.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Relationships & Communication',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Nurture friendships alongside evolving family roles',
        guidance:
          'Invest intentionally in adult friendships, community circles, and honest dialogue with both younger and older family members.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Lifestyle',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Invest seriously in muscle mass, mobility, and heart health',
        guidance:
          'Strength training, daily walking, adequate protein and fiber, quality sleep, and recommended screenings are the highest-return healthspan habits.',
      },
    ],
    nextSteps: [
      {
        id: 'mid-1',
        title: 'Sketch your "Next Chapter" vision',
        detail: 'List 3 things you want more of and 3 things you want less of over the next 5 years.',
        timeframe: 'This weekend',
      },
      {
        id: 'mid-2',
        title: 'Run a clear financial runway check',
        detail: 'Review retirement projections, savings targets, and estate/beneficiary basics with calm clarity.',
        timeframe: 'This month',
      },
      {
        id: 'mid-3',
        title: 'Lock in a strength + mobility routine',
        detail: 'Commit to two or three 30-minute strength sessions plus regular walking each week.',
        timeframe: 'This week',
      },
      {
        id: 'mid-4',
        title: 'Mentor someone or start a beginner pursuit',
        detail: 'Share hard-won lessons with a rising peer or enroll in a curiosity-driven class.',
        timeframe: 'Within 2 weeks',
      },
    ],
  },
  {
    id: 'later-adulthood',
    name: 'Later Adulthood',
    ageRangeLabel: 'Ages 60–74',
    minAge: 60,
    maxAge: 74,
    isChildMode: false,
    summary:
      'A richly textured chapter of transition, freedom, and contribution—offering opportunities to redefine purpose, protect active vitality, and deepen cherished relationships.',
    keyThemes: [
      'Purposeful encore chapters & contribution',
      'Active mobility, cognitive vitality & healthspan',
      'Thoughtful financial distribution & security',
      'Community, mentorship & legacy',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Work, Encore & Purpose',
        icon: { ios: 'briefcase.fill', android: 'work', web: 'work' },
        headline: 'Design structured purpose beyond full-time employment',
        guidance:
          'Whether continuing work selectively, consulting, volunteering, or mentoring, keeping meaningful projects on your calendar sustains energy and identity.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Lifelong Learning',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Challenge your mind with novel, social learning',
        guidance:
          'Book clubs, community university courses, history groups, music, or new creative hobbies stimulate both memory and social connection.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Financial Awareness',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Organize sustainable income, healthcare, and key documents',
        guidance:
          'Clarify retirement withdrawal plans, healthcare coverage, beneficiary records, and simple account inventories so finances stay calm and resilient.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Technology & Digital Confidence',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Use helpful everyday tech while staying scam-savvy',
        guidance:
          'Adopt high-value tools like telehealth portals, digital libraries, and photo sharing, and make a habit of independently verifying unexpected financial requests.',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Fulfillment',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Build weekly rhythm around curiosity, joy, and service',
        guidance:
          'Balancing unstructured freedom with 2–3 anchor commitments each week brings both relaxation and vibrant momentum.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Relationships & Community',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Invest actively in multi-generational and local ties',
        guidance:
          'Strong social connection is one of the strongest predictors of healthy longevity—host small gatherings, join walking groups, or connect across generations.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Vitality',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Prioritize balance, strength, walking, and preventive care',
        guidance:
          'Combining balance exercises, light-to-moderate resistance training, daily walks, and regular vision/hearing/health checkups supports long-term independence.',
      },
    ],
    nextSteps: [
      {
        id: 'later-1',
        title: 'Design your ideal weekly rhythm',
        detail: 'Include movement, a social gathering, a curiosity project, and restful downtime on a simple weekly template.',
        timeframe: 'This week',
      },
      {
        id: 'later-2',
        title: 'Add balance and strength twice a week',
        detail: 'Try a gentle strength class, tai chi, swimming, or guided resistance exercises.',
        timeframe: 'Starting this week',
      },
      {
        id: 'later-3',
        title: 'Organize a clear personal essentials binder',
        detail: 'Consolidate key contacts, account lists, healthcare preferences, and digital security details in one safe place.',
        timeframe: 'This month',
      },
      {
        id: 'later-4',
        title: 'Join or host one recurring community activity',
        detail: 'A walking club, volunteer shift, or monthly coffee group builds dependable joy.',
        timeframe: 'Within 2 weeks',
      },
    ],
  },
  {
    id: 'senior-years',
    name: 'Senior Years',
    ageRangeLabel: 'Ages 75+',
    minAge: 75,
    maxAge: null,
    isChildMode: false,
    summary:
      'A distinguished chapter rich in lived history, dignity, reflection, and meaningful connection—focused on comfort, autonomy, storytelling, and wellbeing.',
    keyThemes: [
      'Dignity, autonomy & everyday comfort',
      'Sharing stories & intergenerational wisdom',
      'Gentle daily movement & cognitive engagement',
      'Warm social ties & trusted support',
    ],
    flexibilityNote: SHARED_FLEXIBILITY_NOTE,
    tips: [
      {
        categoryId: 'career',
        categoryLabel: 'Contribution & Legacy',
        icon: { ios: 'book.closed.fill', android: 'menu_book', web: 'menu_book' },
        headline: 'Share your perspective as a living historian and mentor',
        guidance:
          'Recording voice memos, letters, favorite family recipes, or mentoring in community circles turns decades of experience into a lasting gift.',
      },
      {
        categoryId: 'education',
        categoryLabel: 'Mental Engagement',
        icon: { ios: 'book.fill', android: 'school', web: 'school' },
        headline: 'Keep curiosity alive through stories, music, and conversation',
        guidance:
          'Audiobooks, crossword or card games, music from favorite eras, and lively conversations keep daily life rich and stimulating.',
      },
      {
        categoryId: 'financial',
        categoryLabel: 'Financial Peace of Mind',
        icon: { ios: 'banknote.fill', android: 'savings', web: 'savings' },
        headline: 'Simplify accounts and protect against modern scams',
        guidance:
          'Streamlining recurring bills, keeping trusted family or advisors informed, and pausing to double-check unfamiliar calls or messages protects peace of mind.',
      },
      {
        categoryId: 'technology',
        categoryLabel: 'Accessible Technology',
        icon: { ios: 'laptopcomputer', android: 'devices', web: 'devices' },
        headline: 'Customize devices for comfort and effortless connection',
        guidance:
          'Larger text sizes, voice assistants, simplified video calling, and hearing-friendly audio settings make technology serve you gently.',
      },
      {
        categoryId: 'personal',
        categoryLabel: 'Personal Wellbeing',
        icon: { ios: 'sparkles', android: 'psychology', web: 'psychology' },
        headline: 'Honor your pace and savor small daily rituals',
        guidance:
          'Morning sunlight, favorite music, gratitude reflection, and unhurried time doing what brings genuine calm nurture emotional wellbeing.',
      },
      {
        categoryId: 'relationships',
        categoryLabel: 'Family & Connection',
        icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
        headline: 'Keep regular touchpoints with loved ones and neighbors',
        guidance:
          'Predictable weekly phone calls, shared meals, or neighborhood visits brighten both your week and the lives of those who care about you.',
      },
      {
        categoryId: 'health',
        categoryLabel: 'Health & Daily Comfort',
        icon: { ios: 'heart.fill', android: 'health_and_safety', web: 'health_and_safety' },
        headline: 'Support safe mobility, hydration, and routine checkups',
        guidance:
          'Gentle daily stretching or walking, home fall-prevention checks, regular medication reviews, and hearing/vision care protect independence.',
      },
    ],
    nextSteps: [
      {
        id: 'senior-1',
        title: 'Record one memorable story this week',
        detail: 'Use a voice memo or notebook to capture a favorite childhood memory or life lesson for family.',
        timeframe: 'This week',
      },
      {
        id: 'senior-2',
        title: 'Schedule a regular weekly call or visit',
        detail: 'Pick a predictable day and time to connect with a family member or close friend.',
        timeframe: 'Weekly',
      },
      {
        id: 'senior-3',
        title: 'Adjust phone and tablet accessibility settings',
        detail: 'Increase text size, contrast, or voice shortcuts so reading and calling feel effortless.',
        timeframe: 'Today',
      },
      {
        id: 'senior-4',
        title: 'Enjoy gentle daily movement and sunlight',
        detail: 'A short safe walk, chair stretches, or time outdoors supports mood, sleep, and balance.',
        timeframe: 'Daily',
      },
    ],
  },
];

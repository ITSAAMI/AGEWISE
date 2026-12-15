import type {
  EvidenceType,
  GenerationBoundaryConfig,
  GenerationId,
  GenerationProfile,
  ResearchSource,
} from '@/types/agewise';

/**
 * Configurable working birth-year classification boundaries.
 * These boundaries reflect widely cited demographic conventions (e.g., Pew Research Center
 * for Silent through Gen Z, and demographic projections for Gen Alpha and Gen Beta).
 * Boundaries are working frameworks rather than rigid scientific cutoffs.
 */
export const GENERATION_BOUNDARIES: GenerationBoundaryConfig[] = [
  {
    id: 'greatest',
    name: 'Greatest Generation',
    shortName: 'Greatest Gen',
    startYear: 1901,
    endYear: 1927,
    isPrimaryTableEntry: false,
  },
  {
    id: 'silent',
    name: 'Silent Generation',
    shortName: 'Silent Gen',
    startYear: 1928,
    endYear: 1945,
    isPrimaryTableEntry: true,
  },
  {
    id: 'boomers',
    name: 'Baby Boomers',
    shortName: 'Boomers',
    startYear: 1946,
    endYear: 1964,
    isPrimaryTableEntry: true,
  },
  {
    id: 'gen-x',
    name: 'Generation X',
    shortName: 'Gen X',
    startYear: 1965,
    endYear: 1980,
    isPrimaryTableEntry: true,
  },
  {
    id: 'millennials',
    name: 'Millennials / Gen Y',
    shortName: 'Millennials',
    startYear: 1981,
    endYear: 1996,
    isPrimaryTableEntry: true,
  },
  {
    id: 'gen-z',
    name: 'Generation Z',
    shortName: 'Gen Z',
    startYear: 1997,
    endYear: 2012,
    isPrimaryTableEntry: true,
  },
  {
    id: 'gen-alpha',
    name: 'Generation Alpha',
    shortName: 'Gen Alpha',
    startYear: 2013,
    endYear: 2024,
    isPrimaryTableEntry: true,
  },
  {
    id: 'gen-beta',
    name: 'Generation Beta',
    shortName: 'Gen Beta',
    startYear: 2025,
    endYear: 2039,
    isProjected: true,
    isPrimaryTableEntry: true,
  },
];

export const EVIDENCE_LABELS: Record<
  EvidenceType,
  { label: string; shortDescription: string }
> = {
  'demographic-research': {
    label: 'Demographic Research',
    shortDescription:
      'Birth-cohort ranges and historical milestones grounded in demographic literature.',
  },
  'cohort-observation': {
    label: 'Broad Cohort Observation',
    shortDescription:
      'General cultural and environmental patterns observed across a cohort—never an assessment of an individual.',
  },
  'editorial-guidance': {
    label: 'Editorial Guidance',
    shortDescription:
      'Practical personal-growth suggestions adapted to your current life stage and cohort environment.',
  },
  'personalized-answers': {
    label: 'Personalized to Your Answers',
    shortDescription:
      'Action recommendations shaped directly by the goals, focus area, skills, and challenges you shared.',
  },
};

export const GENERATIONS_BY_ID: Record<GenerationId, GenerationProfile> = {
  greatest: {
    ...GENERATION_BOUNDARIES[0],
    introduction:
      'Born in the opening decades of the 20th century, this cohort grew up amid sweeping global economic shifts and rapid industrialization, shaping traditions of civic endurance and community solidarity.',
    historicalContext:
      'Witnessed the rise of radio broadcasting, early aviation, major global economic upheaval, and mid-century institutional rebuilding.',
    boundaryContext:
      'Demographers commonly place the Greatest Generation between 1901 and 1927, though exact endpoints vary across historians.',
    visual: {
      displayFontStyle: 'serif',
      emblemSymbol: { ios: 'shield.fill', android: 'shield', web: 'shield' },
      eraTagline: 'Civic Endurance & Living Heritage',
      light: {
        accent: '#4A4E5A',
        accentSoft: '#F2F3F6',
        accentBorder: '#D4D7DF',
        accentText: '#2F333D',
        gradient: 'linear-gradient(135deg, #2E323D 0%, #525766 60%, #7C6F5B 100%)',
        surfaceTint: '#F8F7F4',
        badgeBg: '#EAEAE4',
        badgeText: '#3A3D47',
      },
      dark: {
        accent: '#C4B39A',
        accentSoft: '#22242A',
        accentBorder: '#3C3F4A',
        accentText: '#E2D6C3',
        gradient: 'linear-gradient(135deg, #1E2028 0%, #343846 60%, #4E4538 100%)',
        surfaceTint: '#191B20',
        badgeBg: '#2C2F38',
        badgeText: '#E2D6C3',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Community-anchored neighborhoods, print newspapers, and shared radio broadcasts',
        'Strong emphasis on thrift, durability, and long-term stewardship',
      ],
      technologyExposure: [
        'Experienced the transition from early household electrification and radio to modern digital communication over a single lifetime',
      ],
      communicationPreferences: [
        'Direct, face-to-face conversation, handwritten correspondence, and voice calls',
      ],
      socialTrends: [
        'Deep value placed on family continuity, neighborhood mutual aid, and civic participation',
      ],
      learningAndWork: [
        'Apprenticeship, hands-on craftsmanship, and sustained long-tenure careers',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'Long-horizon perspective shaped by living through multiple historical eras',
        'Resourcefulness, patience, and appreciation for durable human relationships',
      ],
      commonChallenges: [
        'Navigating rapid digitization of essential healthcare, banking, and public services',
        'Maintaining regular social connection as mobility or peer networks change',
      ],
      growthOpportunities: [
        'Recording oral histories, family memories, and practical wisdom for younger generations',
        'Using simplified digital tools (voice-assisted calls or large-text video chat) to stay close with family',
      ],
      possibleBlindSpots: [
        'Hesitation to ask family or community support services for help when routines get harder',
      ],
    },
    cohortFocusNote:
      'Preserving personal stories, comfort, autonomy, and meaningful intergenerational bonds often brings the richest fulfillment.',
    cohortTipEnhancements: {
      technology:
        'Accessibility features like voice dictation, large text, and one-tap video calls can keep technology warm and effortless.',
      relationships:
        'Sharing stories from earlier decades creates treasured context for grandchildren and younger family members.',
    },
  },

  silent: {
    ...GENERATION_BOUNDARIES[1],
    introduction:
      'Coming of age during mid-20th-century reconstruction and cultural transition, the Silent Generation bridges traditional civic values with the birth of modern postwar society.',
    historicalContext:
      'Grew up around the Great Depression and World War II years, entering adulthood during the 1950s economic expansion, early television, and foundational civil rights movements.',
    boundaryContext:
      'Pew Research Center defines the Silent Generation as 1928–1945; people born near 1943–1946 often share cultural touchstones with early Baby Boomers.',
    visual: {
      displayFontStyle: 'serif',
      emblemSymbol: { ios: 'book.closed.fill', android: 'menu_book', web: 'menu_book' },
      eraTagline: 'Timeless Poise & Quiet Resilience',
      light: {
        accent: '#546A64',
        accentSoft: '#F1F5F3',
        accentBorder: '#CFDAD6',
        accentText: '#334641',
        gradient: 'linear-gradient(135deg, #2F3E3B 0%, #4E645E 58%, #8A7A63 100%)',
        surfaceTint: '#F8F7F3',
        badgeBg: '#E7EEEB',
        badgeText: '#334641',
      },
      dark: {
        accent: '#A9C2B9',
        accentSoft: '#1D2523',
        accentBorder: '#34443F',
        accentText: '#D2E3DD',
        gradient: 'linear-gradient(135deg, #1E2826 0%, #31433F 58%, #4F4537 100%)',
        surfaceTint: '#161B1A',
        badgeBg: '#263430',
        badgeText: '#D2E3DD',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Golden age of radio transitioning into early broadcast television and print journalism',
        'Postwar civic institutions, classical cinema, and traditional community life',
      ],
      technologyExposure: [
        'Built careers in analog systems before adapting selectively to home computing, mobile phones, and online services later in life',
      ],
      communicationPreferences: [
        'Thoughtful, polite, clear communication—often favoring phone calls, in-person visits, and structured written notes',
      ],
      socialTrends: [
        'Historically valued stability, steady work ethic, prudence, and respect for established institutions',
      ],
      learningAndWork: [
        'Structured classroom instruction, mentorship through tenure, and pride in dependability and craftsmanship',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'Measured judgment, patience, and steady perspective during periods of rapid change',
        'Strong habits of financial prudence, loyalty, and practical follow-through',
      ],
      commonChallenges: [
        'Essential services shifting to app-only or automated interfaces that reduce human contact',
        'Rising online scams targeting older adults alongside faster digital communication norms',
      ],
      growthOpportunities: [
        'Mentoring younger generations through storytelling, practical craft, or community volunteering',
        'Adopting a few trusted digital conveniences (telehealth, photo sharing, audiobooks) on your own terms',
      ],
      possibleBlindSpots: [
        'Minimizing personal needs out of habit of self-reliance when collaborative support would enrich daily life',
      ],
    },
    cohortFocusNote:
      'Balancing independence with supportive connection—and passing on lived perspective—stands out as a deeply rewarding theme.',
    cohortTipEnhancements: {
      financial:
        'Keeping estate documents, trusted contacts, and clear fraud-verification habits up to date protects decades of careful stewardship.',
      technology:
        'Focus only on digital tools that genuinely simplify life—like video calls, medication reminders, or digital libraries—while ignoring unnecessary noise.',
    },
  },

  boomers: {
    ...GENERATION_BOUNDARIES[2],
    introduction:
      'Shaped by the postwar population boom and sweeping cultural, artistic, and economic transformation, Baby Boomers grew up witnessing space exploration, broadcast media, and major social milestones.',
    historicalContext:
      'Experienced the expansion of higher education, the arrival of color television, the civil rights and women’s movements, and the transition from industrial to information-era workplaces.',
    boundaryContext:
      '1946–1964 is the only U.S. Census–standardized generation range, grounded in postwar birth-rate data. Those born in 1955–1964 are sometimes informally nicknamed "Generation Jones" and may relate to aspects of Gen X.',
    visual: {
      displayFontStyle: 'serif',
      emblemSymbol: { ios: 'sun.max.fill', android: 'stars', web: 'stars' },
      eraTagline: 'Warm Heritage & Defining Momentum',
      light: {
        accent: '#B55D2B',
        accentSoft: '#FCF3EC',
        accentBorder: '#EED2BE',
        accentText: '#7D3B16',
        gradient: 'linear-gradient(135deg, #7B341E 0%, #B85D2A 55%, #D99B43 100%)',
        surfaceTint: '#FDF9F5',
        badgeBg: '#F9E8DB',
        badgeText: '#7D3B16',
      },
      dark: {
        accent: '#E8A56B',
        accentSoft: '#2A1E16',
        accentBorder: '#523828',
        accentText: '#F7C99E',
        gradient: 'linear-gradient(135deg, #4B2214 0%, #7C3F1E 55%, #8D6226 100%)',
        surfaceTint: '#1C1714',
        badgeBg: '#3A281D',
        badgeText: '#F7C99E',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Iconic broadcast television moments, vinyl records, print magazines, and major cultural movements of the 1960s–1980s',
        'Broad expansion of suburban neighborhoods, travel, and civic engagement',
      ],
      technologyExposure: [
        'Witnessed and adopted personal computers, email, and smartphones mid-career, bridging analog craftsmanship with digital tools',
      ],
      communicationPreferences: [
        'Direct conversations, phone calls, structured meetings, and clear email correspondence',
      ],
      socialTrends: [
        'Strong emphasis on self-determination, community leadership, and redefining active retirement and encore careers',
      ],
      learningAndWork: [
        'Historically shaped by in-person collaboration, organizational loyalty, visible effort, and career-defining projects',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'Deep institutional knowledge, relationship-building skill, and comfort with face-to-face persuasion',
        'High work commitment and experience steering through multiple economic cycles',
      ],
      commonChallenges: [
        'Transitioning identity and daily structure when stepping back from full-time career roles',
        'Keeping pace with rapidly evolving AI and cloud workflows without unnecessary overwhelm',
      ],
      growthOpportunities: [
        'Channeling decades of domain judgment into advisory work, mentoring, teaching, or passion projects',
        'Learning modern digital security and productivity tools to stay autonomous and creative',
      ],
      possibleBlindSpots: [
        'Equating asynchronous or remote work habits with lower commitment when younger colleagues simply use different norms',
      ],
    },
    cohortFocusNote:
      'Redefining purpose, protecting vitality, and translating deep experience into mentorship or creative chapters are common priorities.',
    cohortTipEnhancements: {
      career:
        'Advisory roles, part-time consulting, board service, or mentoring can turn decades of pattern recognition into flexible impact.',
      health:
        'Combining strength training, mobility work, and regular preventive screenings pays compounding dividends for energy and independence.',
    },
  },

  'gen-x': {
    ...GENERATION_BOUNDARIES[3],
    introduction:
      'Growing up between the analog era and the dawn of the consumer internet, Generation X came of age amid economic shifts, rising dual-income households, and a culture of pragmatic independence.',
    historicalContext:
      'Witnessed the birth of cable TV, early video games, personal home computers, the end of the Cold War, and the rise of the World Wide Web during adolescence or early adulthood.',
    boundaryContext:
      'Pew Research Center defines Generation X as 1965–1980. People born around 1978–1982 are sometimes called "Xennials," blending analog childhoods with early digital young adulthood.',
    visual: {
      displayFontStyle: 'sans',
      emblemSymbol: { ios: 'compass.drawing', android: 'explore', web: 'explore' },
      eraTagline: 'Pragmatic Independence & Refined Focus',
      light: {
        accent: '#1E3A5F',
        accentSoft: '#EEF3F9',
        accentBorder: '#C7D6E8',
        accentText: '#142947',
        gradient: 'linear-gradient(135deg, #0F2038 0%, #1F3B61 62%, #9A7B3F 100%)',
        surfaceTint: '#F6F8FB',
        badgeBg: '#E4ECF5',
        badgeText: '#142947',
      },
      dark: {
        accent: '#D4B46A',
        accentSoft: '#162030',
        accentBorder: '#2C3F5E',
        accentText: '#E8CF92',
        gradient: 'linear-gradient(135deg, #0B1526 0%, #192E4D 62%, #594924 100%)',
        surfaceTint: '#111722',
        badgeBg: '#202E44',
        badgeText: '#E8CF92',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Independent cinema, MTV-era music culture, print zines, and early video arcades',
        'Skepticism of hype paired with appreciation for authenticity and competence',
      ],
      technologyExposure: [
        'Unique bilingual fluency: grew up without smartphones, yet built or adopted the early web, mobile tools, and cloud workplaces',
      ],
      communicationPreferences: [
        'Concise, no-nonsense communication—email, direct text, or short purposeful calls without fluff',
      ],
      socialTrends: [
        'Often navigating the "sandwich" reality of balancing career leadership, teenage/young-adult kids, and aging parents',
      ],
      learningAndWork: [
        'Self-directed problem solving, outcome-oriented autonomy, and pragmatic adaptability across tools and management styles',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'Self-reliance, resourcefulness, and calm troubleshooting under ambiguous conditions',
        'Ability to bridge communication styles between older institutional leaders and younger digital-first teams',
      ],
      commonChallenges: [
        'Carrying simultaneous caregiving, financial, and leadership pressures with limited personal bandwidth',
        'Preventing mid-career plateau or quiet burnout while juggling competing responsibilities',
      ],
      growthOpportunities: [
        'Using cross-generational fluency to step into strategic mentorship, executive synthesis, or independent ventures',
        'Building intentional recovery routines and delegating instead of absorbing every problem solo',
      ],
      possibleBlindSpots: [
        'Defaulting to cynical detachment or solo problem-solving when asking for collaboration could save time and energy',
      ],
    },
    cohortFocusNote:
      'Protecting sustainable energy, clarifying peak-earning financial strategy, and leveraging rare analog-to-digital bridge fluency create strong momentum.',
    cohortTipEnhancements: {
      financial:
        'Peak-earning years often overlap with college or caregiving expenses—stress-testing retirement savings and liquidity protects long-term options.',
      technology:
        'Pairing practical domain expertise with modern AI workflow tools creates outsized leverage without needing to chase every trend.',
    },
  },

  millennials: {
    ...GENERATION_BOUNDARIES[4],
    introduction:
      'Coming of age alongside the rise of the internet, social platforms, and mobile connectivity, Millennials entered adulthood during major economic transitions that reshaped ideas about work, learning, and flexibility.',
    historicalContext:
      'Experienced the shift from dial-up internet to broadband and smartphones, the 2008 global financial crisis, rapid globalization, and the mainstream adoption of remote and collaborative software.',
    boundaryContext:
      'Pew Research Center defines Millennials as 1981–1996. Those born around 1994–1998 are often informally called "Zillennials," bridging Millennial web culture and Gen Z mobile-first life.',
    visual: {
      displayFontStyle: 'sans',
      emblemSymbol: { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up', web: 'trending_up' },
      eraTagline: 'Connected Craft & Intentional Growth',
      light: {
        accent: '#2563EB',
        accentSoft: '#EFF5FF',
        accentBorder: '#C7DCFE',
        accentText: '#1D4ED8',
        gradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 58%, #E07A5F 100%)',
        surfaceTint: '#F7FAFF',
        badgeBg: '#E4EEFF',
        badgeText: '#1E40AF',
      },
      dark: {
        accent: '#7EB3FF',
        accentSoft: '#162136',
        accentBorder: '#2A4066',
        accentText: '#B3D1FF',
        gradient: 'linear-gradient(135deg, #162654 0%, #1E448F 58%, #7E4539 100%)',
        surfaceTint: '#111827',
        badgeBg: '#1E3154',
        badgeText: '#B3D1FF',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Early web forums, MP3s and streaming, prestige television, podcasts, and experience-centered travel and food culture',
        'Growing mainstream awareness of mental health, work-life integration, and purpose-driven organizations',
      ],
      technologyExposure: [
        'Digital pioneers who remember life before smartphones while leading the adoption of cloud tools, social media, and modern apps',
      ],
      communicationPreferences: [
        'Asynchronous messaging, collaborative docs, concise Slack/chat threads, and purposeful video calls',
      ],
      socialTrends: [
        'Later average milestones around homeownership or family formation compared to prior cohorts, driven largely by housing and labor economics',
      ],
      learningAndWork: [
        'Continuous self-upskilling via online courses, collaborative team environments, transparent feedback, and flexible hybrid schedules',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'High adaptability across changing digital platforms, business models, and cross-functional teams',
        'Strong empathy, openness to feedback, and willingness to modernize outdated processes',
      ],
      commonChallenges: [
        'Housing affordability, student debt legacies, and balancing ambitious career growth with family or personal wellbeing',
        'Decision fatigue from constant digital notifications and social comparison',
      ],
      growthOpportunities: [
        'Moving from individual contributor mastery to high-leverage leadership, ownership, or specialized niche expertise',
        'Turning information consumption into focused execution on 1–2 long-term priorities',
      ],
      possibleBlindSpots: [
        'Over-optimizing choices or chasing perfection before taking a messy, high-learning first step',
      ],
    },
    cohortFocusNote:
      'Simplifying priorities, compounding financial resilience, and converting broad adaptability into deep leverage often unlock the biggest breakthroughs.',
    cohortTipEnhancements: {
      career:
        'Transitioning from doing everything well to owning clear strategic outcomes—and mentoring newer teammates—accelerates growth.',
      financial:
        'Automating long-term savings and ignoring lifestyle comparison helps steady progress even in high-cost markets.',
    },
  },

  'gen-z': {
    ...GENERATION_BOUNDARIES[5],
    introduction:
      'The first cohort to grow up entirely inside the smartphone, high-speed internet, and algorithmic media era, Generation Z blends rapid digital fluency with pragmatic awareness of economic and global change.',
    historicalContext:
      'Came of age with on-demand video, mobile social networks, remote education shifts during the 2020s, and the rapid emergence of generative AI tools during formative school and early career years.',
    boundaryContext:
      'Pew Research Center defines Generation Z as starting in 1997, with 2012 widely used as the working endpoint. Birth years 1995–1998 and 2011–2014 sit near cultural transition zones.',
    visual: {
      displayFontStyle: 'sans',
      emblemSymbol: { ios: 'bolt.fill', android: 'bolt', web: 'bolt' },
      eraTagline: 'Digital Native & Future-Shaping',
      light: {
        accent: '#5B4BFF',
        accentSoft: '#F2F0FF',
        accentBorder: '#D4CEFF',
        accentText: '#4333DB',
        gradient: 'linear-gradient(135deg, #2563EB 0%, #5B4BFF 52%, #9333EA 100%)',
        surfaceTint: '#F8F7FF',
        badgeBg: '#EAE6FF',
        badgeText: '#4333DB',
      },
      dark: {
        accent: '#A79BFF',
        accentSoft: '#1D1A36',
        accentBorder: '#3B3470',
        accentText: '#CEC7FF',
        gradient: 'linear-gradient(135deg, #1D4ED8 0%, #4C38DB 52%, #6D28D9 100%)',
        surfaceTint: '#141326',
        badgeBg: '#2A2552',
        badgeText: '#CEC7FF',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Short-form video, creator communities, gaming spaces, indie aesthetics, and globalized internet subcultures',
        'Direct conversations around mental wellbeing, authenticity, identity, and pragmatic career security',
      ],
      technologyExposure: [
        'Native mobile and cloud fluidity—comfortable learning via video tutorials, interactive communities, and AI copilots',
      ],
      communicationPreferences: [
        'Fast, visual, multimedia communication—DMs, voice notes, memes, and transparent directness over stiff formality',
      ],
      socialTrends: [
        'Blending entrepreneurial side projects, flexible career paths, and renewed craving for real-world third places and offline community',
      ],
      learningAndWork: [
        'Self-taught modular learning, project portfolios alongside formal credentials, and valuing clarity, mentorship, and practical impact',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'Fast tool adoption, creative synthesis across media, and comfort navigating globally diverse communities',
        'Willingness to question rigid norms and speak openly about wellbeing and fairness',
      ],
      commonChallenges: [
        'Algorithmic attention fragmentation, comparison pressure, and navigating an AI-disrupted entry-level job market',
        'Building deep in-person professional networks when early work or study has been heavily remote',
      ],
      growthOpportunities: [
        'Combining rapid AI and digital fluency with durable human fundamentals: deep focus, clear writing, and face-to-face relationship building',
        'Building tangible portfolio projects and mentorship relationships early',
      ],
      possibleBlindSpots: [
        'Mistaking fast online summaries for deep domain mastery, or avoiding uncomfortable live conversations in favor of text',
      ],
    },
    cohortFocusNote:
      'Pairing native digital speed with deep sustained attention, real-world mentors, and foundational craft creates an extraordinary edge.',
    cohortTipEnhancements: {
      technology:
        'Use AI tools to accelerate learning and prototyping—while actively practicing unassisted thinking, writing, and debugging so your core judgment stays sharp.',
      relationships:
        'Investing in a few real-world communities, clubs, or coffee chats builds trust faster than online networking alone.',
    },
  },

  'gen-alpha': {
    ...GENERATION_BOUNDARIES[6],
    introduction:
      'Born entirely in the 21st century into a world of touchscreens, voice assistants, and interactive media, Generation Alpha is growing up with unprecedented access to creative tools and global knowledge.',
    historicalContext:
      'Early childhood overlapped with ubiquitous tablets, streaming ecosystems, interactive learning platforms, 2020s hybrid schooling, and the everyday arrival of AI interfaces.',
    boundaryContext:
      '2013–2024 is a widely used demographic working range popularized by social researcher Mark McCrindle; major statistical agencies have not yet finalized a single permanent endpoint.',
    visual: {
      displayFontStyle: 'rounded',
      emblemSymbol: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
      eraTagline: 'Curious Creators & Playful Discovery',
      light: {
        accent: '#0891B2',
        accentSoft: '#ECFAFD',
        accentBorder: '#BCE8F2',
        accentText: '#0E7490',
        gradient: 'linear-gradient(135deg, #0284C7 0%, #06B6D4 55%, #F59E0B 100%)',
        surfaceTint: '#F4FBFD',
        badgeBg: '#DFF5FA',
        badgeText: '#0E7490',
      },
      dark: {
        accent: '#5EEAD4',
        accentSoft: '#12272E',
        accentBorder: '#214E5C',
        accentText: '#99F6E4',
        gradient: 'linear-gradient(135deg, #075985 0%, #0E7490 55%, #92400E 100%)',
        surfaceTint: '#0E1C22',
        badgeBg: '#193842',
        badgeText: '#99F6E4',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Interactive sandbox games, creator storytelling, animated worlds, and visual-first discovery',
        'Exposure to diverse global cultures and voices from early childhood',
      ],
      technologyExposure: [
        'Touch, voice, and AI-assisted interfaces feel completely natural—making thoughtful digital habits and offline play equally important',
      ],
      communicationPreferences: [
        'Visual, playful, interactive expression through drawings, games, co-play, and expressive storytelling',
      ],
      socialTrends: [
        'Growing awareness of environmental stewardship, digital creativity, and blended physical-digital hobbies',
      ],
      learningAndWork: [
        'Hands-on, visual, gamified, and project-based learning environments supported by teachers and families',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'Natural comfort experimenting with new creative tools, visual storytelling, and interactive problem solving',
        'Broad curiosity about science, nature, art, and how systems work',
      ],
      commonChallenges: [
        'High-stimulation apps and short videos competing with quiet reading, boredom-fueled creativity, and outdoor play',
        'Learning to tell reliable information from flashy or AI-generated content online',
      ],
      growthOpportunities: [
        'Turning screen time from passive watching into active making—coding games, drawing, building music, or writing stories',
        'Developing patience, hands-on hobbies, and joyful real-world friendships',
      ],
      possibleBlindSpots: [
        'Expecting instant answers from devices rather than enjoying the slow, rewarding puzzle of figuring something out step by step',
      ],
    },
    cohortFocusNote:
      'Nurturing curiosity, healthy screen balance, hands-on making, reading, and warm family support builds strong lifelong foundations.',
    cohortTipEnhancements: {
      technology:
        'Shift from passive scrolling to active creating—like drawing, simple coding puzzles, or building digital stories—with healthy family screen rhythms.',
      education:
        'Following curiosity through books, science experiments, and asking "why?" turns everyday moments into lasting learning.',
    },
  },

  'gen-beta': {
    ...GENERATION_BOUNDARIES[7],
    introduction:
      'As the newest projected demographic cohort, Generation Beta is arriving in an era shaped by ambient AI, renewable technology transitions, and deeply interconnected global communities.',
    historicalContext:
      'Born from 2025 onward, this cohort’s formative childhood will unfold alongside intelligent everyday tools, evolving climate solutions, and new models of education and healthcare.',
    boundaryContext:
      '2025–2039 is a projected working boundary introduced in demographic forecasting (including McCrindle Research). Real historical events over the next two decades will ultimately refine its definition.',
    visual: {
      displayFontStyle: 'rounded',
      emblemSymbol: { ios: 'globe.americas.fill', android: 'rocket_launch', web: 'rocket_launch' },
      eraTagline: 'Imaginative Horizon & Next-Era Beginnings',
      light: {
        accent: '#0D9488',
        accentSoft: '#EEFCF9',
        accentBorder: '#B9EFE6',
        accentText: '#0F766E',
        gradient: 'linear-gradient(135deg, #0F766E 0%, #0EA5E9 52%, #7C3AED 100%)',
        surfaceTint: '#F4FCFB',
        badgeBg: '#DFF7F3',
        badgeText: '#0F766E',
      },
      dark: {
        accent: '#5EEAD4',
        accentSoft: '#122629',
        accentBorder: '#244F54',
        accentText: '#A7F3D0',
        gradient: 'linear-gradient(135deg, #115E59 0%, #0369A1 52%, #5B21B6 100%)',
        surfaceTint: '#0E1B1E',
        badgeBg: '#193B3F',
        badgeText: '#A7F3D0',
      },
    },
    characteristics: {
      culturalInfluences: [
        'Early childhood unfolding in an AI-native, globally connected, and sustainability-conscious world',
        'Blending rich physical play with smart, personalized learning tools',
      ],
      technologyExposure: [
        'Ambient intelligence and personalized digital tools will likely feel as ordinary as electricity did to earlier cohorts',
      ],
      communicationPreferences: [
        'In these earliest years, bonding happens through voice, warmth, storytelling, music, and responsive human presence',
      ],
      socialTrends: [
        'Families increasingly prioritizing human-centered play, nature exposure, emotional literacy, and intentional tech boundaries',
      ],
      learningAndWork: [
        'Early developmental foundations centered on play, language, curiosity, sensory exploration, and secure relationships',
      ],
    },
    strengthsAndChallenges: {
      potentialStrengths: [
        'Growing up with access to extraordinary adaptive learning, creative, and accessibility tools',
        'Potential for deep global empathy and interdisciplinary imagination',
      ],
      commonChallenges: [
        'Navigating an increasingly synthetic media environment where human judgment and grounding in physical reality matter even more',
      ],
      growthOpportunities: [
        'Prioritizing unhurried play, reading aloud, nature exploration, and warm human connection during early childhood',
      ],
      possibleBlindSpots: [
        'Because Generation Beta is just beginning, any traits are forward-looking context rather than established cohort findings',
      ],
    },
    cohortFocusNote:
      'In these early years, human warmth, reading aloud, outdoor discovery, and playful curiosity are the greatest gifts any child can receive.',
    cohortTipEnhancements: {
      technology:
        'During early childhood, pediatric guidance emphasizes minimal passive screen exposure and maximizing real-world interaction, play, and shared reading.',
    },
  },
};

export const METHODOLOGY_SOURCES: ResearchSource[] = [
  {
    id: 'pew-generations',
    organization: 'Pew Research Center',
    title: 'Defining Generations: Where Millennials End and Generation Z Begins',
    description:
      'Foundational methodology explaining working birth-year ranges (Silent through Gen Z), cohort vs. age vs. period effects, and why boundaries are analytical tools rather than rigid labels.',
    url: 'https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/',
  },
  {
    id: 'pew-method-update',
    organization: 'Pew Research Center',
    title: '5 Things to Keep in Mind When You Hear About Gen Z, Millennials, Boomers and Other Generations',
    description:
      'Explains why generational categories should never be treated as deterministic personality assessments and why diversity within each cohort exceeds stereotypes.',
    url: 'https://www.pewresearch.org/short-reads/2023/05/22/5-things-to-keep-in-mind-when-you-hear-about-gen-z-millennials-boomers-and-other-generations/',
  },
  {
    id: 'us-census',
    organization: 'U.S. Census Bureau',
    title: 'Demographic Analysis & Baby Boom Cohort Benchmarks',
    description:
      'Official demographic framing of the postwar Baby Boom (1946–1964) and population age structure trends.',
    url: 'https://www.census.gov/topics/population/age-and-sex.html',
  },
  {
    id: 'apa-lifespan',
    organization: 'American Psychological Association (APA)',
    title: 'Lifespan Development & Emerging Adulthood Context',
    description:
      'Research overview distinguishing age-related developmental life stages from generational cohort membership.',
    url: 'https://www.apa.org/topics/aging-older-adults',
  },
  {
    id: 'mccrindle-alpha-beta',
    organization: 'McCrindle Research',
    title: 'Generation Alpha & Projected Generation Beta Cohort Framing',
    description:
      'Demographic forecasting that coined the working labels Generation Alpha (2013–2024 range commonly aligned with Pew’s 2012 Gen Z cutoff) and projected Generation Beta (2025–2039).',
    url: 'https://mccrindle.com.au/article/generation-beta-defined/',
  },
];

export interface EducationEntry {
  degree: string;
  institution: string;
  status: string;
}

export interface RoleDetail {
  title: string;
  highlights: string[];
}

export interface ExperienceEntry {
  organization: string;
  location?: string;
  roles: RoleDetail[];
}

export interface DeveloperProfile {
  fullName: string;
  initials: string;
  roles: string[];
  motto: string;
  location: string;
  experienceSummary: string;
  introductionParagraphs: string[];
  approachQuote: string;
  education: EducationEntry[];
  academicInterests: string[];
  academicAmbition: string;
  experience: ExperienceEntry[];
  technicalDomains: {
    category: string;
    items: string[];
  }[];
}

export const DEVELOPER_PROFILE: DeveloperProfile = {
  fullName: 'Syed Amir Hayat Kakakhel',
  initials: 'SA',
  roles: [
    'Software Engineer',
    'Full-Stack Developer',
    'Lecturer',
    'AI Enthusiast',
  ],
  motto: 'Building software, exploring intelligent technologies, and sharing knowledge.',
  location: 'Pakistan',
  experienceSummary: '~3 Years Software Development',
  introductionParagraphs: [
    'Syed Amir Hayat Kakakhel is a Pakistani Software Engineer, Full-Stack Developer, Lecturer, and technology enthusiast with approximately three years of software development experience.',
    'He works at the intersection of software engineering, artificial intelligence, education, and cybersecurity—building practical software solutions, exploring emerging technologies, and helping others develop strong technical skills.',
  ],
  approachQuote:
    'Learn continuously, build meaningful products, solve real-world problems, and share knowledge with others.',
  education: [
    {
      degree: 'MS Computer Science',
      institution: 'Northern University, Nowshera',
      status: 'Currently Pursuing',
    },
    {
      degree: 'BS Computer Science',
      institution: 'Abdul Wali Khan University, Mardan',
      status: 'Completed',
    },
  ],
  academicInterests: [
    'Artificial Intelligence',
    'Machine Learning & Advanced ML',
    'Artificial Neural Networks & Deep Learning',
    'Advanced Cybersecurity',
    'System Architecture & Software Engineering',
    'Research Methodology',
  ],
  academicAmbition:
    'Long-term academic ambition: develop strong research capabilities and pursue a PhD.',
  experience: [
    {
      organization: 'Northern University, Nowshera',
      roles: [
        {
          title: 'Lecturer',
          highlights: [
            'Teaching computer science and technology-related subjects.',
            'Preparing lectures, practical labs, assignments, and student projects.',
            'Mentoring students in programming and software development.',
            'Encouraging practical learning and project-based education.',
          ],
        },
        {
          title: 'Assistant Editor — Online & Distance Learning (ODL)',
          highlights: [
            'Contributing to Online and Distance Learning academic operations.',
            'Supporting academic content and digital learning initiatives.',
            'Advancing university-level digital education systems.',
          ],
        },
        {
          title: 'Additional Responsibilities',
          highlights: [
            'BCS 1A Class Adviser.',
            'Student mentoring and academic coordination.',
            'Participation in technology-related student activities.',
          ],
        },
      ],
    },
    {
      organization: 'Fauji Foundation College',
      roles: [
        {
          title: 'Previous Teaching Experience',
          highlights: ['FSC teaching experience in academic and foundational technical studies.'],
        },
      ],
    },
  ],
  technicalDomains: [
    {
      category: 'Software & Application Engineering',
      items: [
        'Full-Stack Development',
        'Mobile App Development (React Native & Expo)',
        'System Architecture',
        'Modern Web Development',
      ],
    },
    {
      category: 'AI, Security & Digital Learning',
      items: [
        'Artificial Intelligence & Deep Learning',
        'Machine Learning Systems',
        'Cybersecurity Fundamentals',
        'Online & Distance Learning (ODL) Systems',
      ],
    },
  ],
};

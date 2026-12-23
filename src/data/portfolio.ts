export interface NavItem {
  id: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'office' | 'accounts' | 'professional';
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  sector: string;
  duration: string;
  type: string;
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: 'Academic Record' | 'Placeholder' | 'Live';
  shortDescription: string;
  detailedDescription: string;
  notes: string[];
  tags: string[];
  /** Provide a real URL here to automatically display the Live Demo button */
  demoUrl?: string;
  /** Optional source code URL */
  repoUrl?: string;
  year?: string;
}

export interface EducationItem {
  degree: string;
  specialization?: string;
  institution: string;
  university?: string;
  duration: string;
  status: string;
  courseType: string;
  highlights?: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  skills: string;
}

export interface ReferenceItem {
  name: string;
  designation: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    fullName: 'Ashwin Kumar',
    formalName: 'K. Ashwin Kumar',
    initials: 'AK',
    badge: 'OPEN TO OPPORTUNITIES',
    statusLabel: 'OPEN TO WORK',
    role: 'B.Com Computer Application Student',
    heroDescription:
      'Motivated student with an interest in business and computer applications, developing practical skills in accounting, office applications and workplace operations.',
    location: 'Rajapalayam, Tamil Nadu, India',
    email: 'ashwinkumar151206@gmail.com',
    phoneDisplay: '+91 9342515575',
    phoneHref: 'tel:+919342515575',
    whatsappNumber: '919342515575',
    whatsappUrl: 'https://wa.me/919342515575',
    /**
     * Place the original uploaded photograph (`Ashwin kumar.jpeg`) at:
     * `public/ashwin-portrait.jpg`
     */
    portraitSrc: `${import.meta.env.BASE_URL}ashwin-portrait.jpg`,
    portraitAlt: 'Original portrait photograph of Ashwin Kumar',
  },

  navItems: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ] as NavItem[],

  stats: [
    { value: '01', label: 'Internship', detail: 'Active since 2026' },
    { value: '2027', label: 'Expected Graduation', detail: 'Full-Time Degree' },
    { value: '07+', label: 'Core Skills', detail: 'Office, Accounts & Soft' },
    { value: 'B.Com', label: 'Computer Applications', detail: 'MKU Affiliated' },
  ] as StatItem[],

  about: {
    heading: 'Building a strong foundation where commerce meets practical computing.',
    paragraphs: [
      'Ashwin Kumar is pursuing a Bachelor of Commerce (Computer Application) at PSR Arts and Science College, Sevalpatti, affiliated with Madurai Kamaraj University. Based in Rajapalayam, Tamil Nadu, he is focused on developing dependable business, accounting, and computer application skills for entry-level and internship roles.',
      'As stated in his resume, he brings a keen interest in business applications, accounting, finance, data analytics, and emerging technologies—paired with a willingness to learn on the job and contribute reliably as both an independent learner and a team member.',
    ],
    highlights: [
      {
        title: 'Business & Computer Applications',
        description:
          'Studying commerce fundamentals alongside computer application coursework to bridge office operations and digital workflows.',
      },
      {
        title: 'Basic Accounting Knowledge',
        description:
          'Developing foundational skills in basic accounting principles, billing awareness, and Tally (Basic) for business record-keeping.',
      },
      {
        title: 'Practical Workplace Exposure',
        description:
          'Gaining real-world experience through an ongoing internship covering trading operations, stock handling, delivery coordination, and CCTV monitoring.',
      },
      {
        title: 'Communication & Teamwork',
        description:
          'Comfortable collaborating with colleagues and assisting customers clearly in both Tamil and English.',
      },
    ],
    interests: [
      'Business Applications',
      'Accounting & Finance',
      'Workplace Operations',
      'Data Analytics (Interest)',
      'Artificial Intelligence (Interest)',
      'Digital Marketing (Interest)',
    ],
  },

  skillGroups: [
    {
      id: 'office',
      title: 'Office Applications',
      subtitle: 'Everyday productivity & documentation',
      icon: 'office',
      skills: [
        { name: 'MS Word', note: 'Document drafting & formatting' },
        { name: 'MS Excel', note: 'Spreadsheets & basic tables' },
        { name: 'PowerPoint', note: 'Clean slide presentations' },
      ],
    },
    {
      id: 'accounts',
      title: 'Accounts',
      subtitle: 'Commerce & record-keeping foundations',
      icon: 'accounts',
      skills: [
        { name: 'Tally (Basic)', note: 'Foundational accounting exposure' },
        { name: 'Basic Accounting', note: 'Billing & transaction basics' },
      ],
    },
    {
      id: 'professional',
      title: 'Professional Skills',
      subtitle: 'Workplace readiness & collaboration',
      icon: 'professional',
      skills: [
        { name: 'Communication', note: 'Customer & team interaction' },
        { name: 'Problem Solving', note: 'Practical day-to-day support' },
        { name: 'Teamwork', note: 'Reliable group coordination' },
        { name: 'Time Management', note: 'Organized task execution' },
      ],
    },
  ] as SkillGroup[],

  additionalResumeSkills: [
    'Leadership',
    'Collaboration',
    'Innovation',
    'Analytics',
    'Digital Marketing',
  ],

  languages: [
    { name: 'Tamil', proficiency: 'Native / Mother Tongue', skills: 'Read · Speak · Write' },
    { name: 'English', proficiency: 'Working Proficiency', skills: 'Read · Speak · Write' },
  ] as LanguageItem[],

  experience: [
    {
      id: 'exchange-inter-traders',
      role: 'Intern',
      organization: 'Exchange-inter Traders',
      sector: 'CCTV, Trading, Goods Exchange & Transport',
      duration: '2026 – Present',
      type: 'Internship',
      responsibilities: [
        'CCTV products, basic installation and monitoring.',
        'Purchase and sales process monitoring, including billing support.',
        'Stock management and goods exchange operations.',
        'Transportation and delivery assistance.',
        'Customer handling and basic office management exposure.',
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'karthick-traders',
      title: 'Karthick Traders',
      category: 'Academic Project',
      status: 'Academic Record',
      year: 'B.Com (CA)',
      shortDescription:
        'Academic project referenced in official academic records. Detailed project summary, tools used, and documentation are awaiting addition.',
      detailedDescription:
        '“Karthick Traders” is listed as an academic project in Ashwin Kumar’s submitted application record. To maintain complete accuracy, no technical features, software stack, metrics, or live URLs have been fabricated here. Full documentation, screenshots, and outcomes can be added once ready.',
      notes: [
        'Referenced in academic records (B.Com Computer Application).',
        'Project scope, tools, and visual artifacts are not yet published.',
        'A Live Demo button will appear here automatically once a verified URL is provided.',
      ],
      tags: ['Academic Project', 'Documentation Pending'],
    },
    {
      id: 'upcoming-project-slot',
      title: 'Upcoming Project Showcase',
      category: 'Reserved Placeholder',
      status: 'Placeholder',
      shortDescription:
        'Reserved slot for future practical work in accounting, office applications, or business operations. No placeholder achievements invented.',
      detailedDescription:
        'This card is intentionally left as a clean placeholder until actual project details are supplied. Whether it becomes an MS Excel workbook showcase, a Tally (Basic) accounting case study, or a computer application assignment, it will be updated with verified details and real links.',
      notes: [
        'Intentionally reserved — no fabricated projects or fake demos.',
        'Ready to showcase future coursework or internship deliverables.',
        'Supports live demo links and detailed technology tags once published.',
      ],
      tags: ['Placeholder', 'Coming Soon'],
    },
  ] as ProjectItem[],

  education: {
    primary: {
      degree: 'Bachelor of Commerce (Computer Application)',
      institution: 'PSR Arts and Science College, Sevalpatti',
      university: 'Madurai Kamaraj University',
      duration: '2024 – 2027',
      status: 'Pursuing',
      courseType: 'Full Time',
      highlights: [
        'No break in studies',
        'No pending backlogs',
        'Focus on business, accounting, and computer applications',
      ],
    } as EducationItem,
    previous: [
      {
        degree: 'Higher Secondary (12th / HSC)',
        specialization: 'Computer Application',
        institution: 'Government Higher Secondary School',
        university: 'State Board',
        duration: '2023 – 2024',
        status: 'Completed',
        courseType: 'Full Time',
      },
      {
        degree: 'Secondary School (10th / SSC)',
        institution: 'Government Higher Secondary School',
        university: 'State Board',
        duration: '2021 – 2022',
        status: 'Completed',
        courseType: 'Full Time',
      },
    ] as EducationItem[],
  },

  references: [
    {
      name: 'Dr. P. Kaleeswaran',
      designation: 'Assistant Professor',
    },
    {
      name: 'Dr. K. P. Dayana',
      designation: 'Assistant Professor',
    },
  ] as ReferenceItem[],
} as const;

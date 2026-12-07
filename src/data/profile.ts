export interface ContactLinkItem {
  id: 'linkedin' | 'github' | 'kaggle' | 'email';
  label: string;
  handle: string;
  href: string;
}

export interface AcademicProfile {
  institution: string;
  degree: string;
  faculty: string;
  department: string;
  period: string;
  selectedLearning: readonly string[];
}

export interface ProfileData {
  name: string;
  handle: string;
  coreIdentity: string;
  domainLabel: string;
  institution: string;
  degree: string;
  organization: string;
  location: string;
  bio: readonly string[];
  academic: AcademicProfile;
  contacts: readonly ContactLinkItem[];
  principle: string;
  portfolioUrl: string;
}

export const profile: ProfileData = {
  name: 'Denuwan Wijesinghe',
  handle: 'Denuwan392',
  coreIdentity: 'Understanding and building intelligent machines.',
  domainLabel: 'ARTIFICIAL INTELLIGENCE',
  institution: 'University of Moratuwa',
  degree: 'BSc (Hons) in Artificial Intelligence',
  organization: 'WIWIS.AI',
  location: 'Sri Lanka',
  bio: [
    'My work examines how intelligent machines learn, reason, coordinate, and operate under real-world constraints — spanning machine learning, multi-agent systems, cognitive architectures, and language technologies including low-resource languages.',
    'I study Artificial Intelligence at the University of Moratuwa and work on applied AI systems at WIWIS.AI, focusing on mathematical foundations, controlled experimentation, and measurable system behavior.',
  ],
  academic: {
    institution: 'University of Moratuwa',
    degree: 'BSc (Hons) in Artificial Intelligence',
    faculty: 'Faculty of Information Technology',
    department: 'Department of Computational Mathematics',
    period: '2024–2028 (expected)',
    selectedLearning: [
      'Machine Learning Specialization — DeepLearning.AI',
      'Introduction to Data Engineering — IBM',
      'AI Agents Fundamentals — Hugging Face',
    ],
  },
  contacts: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'denuwan-wijesinghe',
      href: 'https://www.linkedin.com/in/denuwan-wijesinghe-2423971b8/',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@Denuwan392',
      href: 'https://github.com/Denuwan392',
    },
    {
      id: 'kaggle',
      label: 'Kaggle',
      handle: 'denuwanwijesinghe',
      href: 'https://www.kaggle.com/denuwanwijesinghe',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'ddenuwan38@gmail.com',
      href: 'mailto:ddenuwan38@gmail.com',
    },
  ],
  principle: 'Build carefully. Measure honestly. Publish what matters.',
  portfolioUrl: 'https://denuwan392.github.io/Denuwan392/',
};

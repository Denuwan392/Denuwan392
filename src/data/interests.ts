export interface InterestDomain {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  topics: readonly string[];
}

export const interestDomains: readonly InterestDomain[] = [
  {
    id: 'learning-perception',
    code: '01',
    title: 'Learning & Perception',
    subtitle: 'Representation, statistical inference, and sensory signals',
    topics: [
      'Machine learning',
      'Statistical learning',
      'Language and speech',
      'Multimodal intelligence',
      'Low-resource languages',
    ],
  },
  {
    id: 'reasoning-autonomy',
    code: '02',
    title: 'Reasoning & Autonomy',
    subtitle: 'Deliberative architectures and coordinated agency',
    topics: [
      'Cognitive systems',
      'Multi-agent systems',
      'Knowledge representation',
      'Decision-making',
      'Intelligent machine architectures',
    ],
  },
  {
    id: 'mathematical-foundations',
    code: '03',
    title: 'Mathematical & Computational Foundations',
    subtitle: 'Formal grounding and empirical methodology',
    topics: [
      'Probability and statistics',
      'Optimization',
      'Mathematical modelling',
      'Experimental evaluation',
    ],
  },
];

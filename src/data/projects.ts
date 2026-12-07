export type IllustrationKind =
  | 'swarm-gridworld'
  | 'verification-graph'
  | 'nine-agent-hub'
  | 'speaker-waveform'
  | 'transit-network'
  | 'edge-vision-scale';

export interface ProjectMetric {
  value: string;
  label: string;
  context?: string;
}

export interface ProjectRecognition {
  label: string;
  tier: 'runner-up' | 'finalist';
}

export interface SelectedProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  year?: string;
  affiliation?: string;
  description: string;
  architectureNotes: string;
  illustration: IllustrationKind;
  metric?: ProjectMetric;
  recognition?: ProjectRecognition;
  concepts: readonly string[];
  repoUrl?: string;
  repoStatus: 'public' | 'private';
}

export interface AdditionalProject {
  id: string;
  slug: string;
  title: string;
  focus: string;
  domain: string;
  repoUrl?: string;
  repoStatus: 'public' | 'private';
}

export const selectedProjects: readonly SelectedProject[] = [
  {
    id: 'PRJ-01',
    slug: 'selective-slm-swarm',
    title: 'Selective SLM Consultation for Resource-Efficient Swarm Coordination',
    category: 'Artificial Cognitive Systems',
    year: '2026',
    description:
      'A hybrid cognitive swarm architecture combining autonomous agents, deterministic recovery and selective small language model consultation.',
    architectureNotes:
      'Evaluated across 360 experimental runs spanning six gridworld scenarios, contrasting selective consultation triggers and deterministic fallback against always-on coordination.',
    illustration: 'swarm-gridworld',
    metric: {
      value: '98.68%',
      label: 'fewer mock-coordinator calls',
      context: '360 runs · 6 gridworlds',
    },
    concepts: ['Multi-agent systems', 'Small language models', 'LoRA', 'Experimental evaluation'],
    repoStatus: 'private',
  },
  {
    id: 'PRJ-02',
    slug: 'saferata',
    title: 'SafeRata',
    category: 'Multi-Agent Intelligence',
    year: '2026',
    description:
      'A multi-agent system for foreign job offer verification, recruitment fraud detection and evidence-based risk assessment.',
    architectureNotes:
      'Combines licence verification, structured evidence retrieval, knowledge graph traversal, and deterministic risk scoring built with Jac and ReAct-style agent reasoning.',
    illustration: 'verification-graph',
    recognition: {
      label: '2nd Runner-up · Jaseci Labs 2026',
      tier: 'runner-up',
    },
    concepts: ['Jac', 'Knowledge graphs', 'ReAct', 'Multi-agent reasoning', 'Deterministic risk scoring'],
    repoStatus: 'private',
  },
  {
    id: 'PRJ-03',
    slug: 'homeos',
    title: 'HomeOS',
    category: 'Autonomous Systems',
    year: '2026',
    description:
      'A household optimization system coordinating nine specialized agents for inventory, budgeting, receipt understanding and meal planning.',
    architectureNotes:
      'Central state orchestration via LangGraph routing specialized sub-agents and retrieval-augmented memory across recurring household workflows.',
    illustration: 'nine-agent-hub',
    recognition: {
      label: 'AgentriX 2026 Finalist',
      tier: 'finalist',
    },
    concepts: ['LangGraph', 'Autonomous agents', 'RAG', 'Orchestration'],
    repoUrl: 'https://github.com/Agentrix-ComES/AGENTRIX26-TEAM39-Neural-Surge',
    repoStatus: 'public',
  },
  {
    id: 'PRJ-04',
    slug: 'speaker-role-classification',
    title: 'Speaker Role Classification',
    category: 'Language Intelligence',
    affiliation: 'Embla Software Innovation (Pvt) Ltd.',
    description:
      'A machine learning approach for identifying organizational roles from conversational and linguistic patterns in meeting transcripts.',
    architectureNotes:
      'Developed in collaboration with Embla Software Innovation (Pvt) Ltd. and connected to SpeechInSight, combining TF-IDF, truncated SVD, linguistic markers, and XGBoost.',
    illustration: 'speaker-waveform',
    concepts: ['TF-IDF', 'Truncated SVD', 'XGBoost', 'Linguistic features', 'NLP'],
    repoUrl: 'https://github.com/Denuwan392/speaker-role-classifier',
    repoStatus: 'public',
  },
  {
    id: 'PRJ-05',
    slug: 'smart-transit-companion',
    title: 'Smart Transit Companion',
    category: 'Multilingual Intelligence',
    year: '2025',
    description:
      'A multilingual transportation assistant combining retrieval, reasoning and real-time transportation information.',
    architectureNotes:
      'Supports Sinhala, Tamil, and English transit queries by combining timetable vector retrieval, agentic routing in LangGraph, and live rail schedule lookups.',
    illustration: 'transit-network',
    recognition: {
      label: 'Sri Lanka AI Challenge 2025 Finalist',
      tier: 'finalist',
    },
    concepts: ['RAG', 'LangGraph', 'Multilingual systems', 'Vector databases'],
    repoUrl: 'https://github.com/Denuwan392/SLAIC073_Synexis',
    repoStatus: 'public',
  },
  {
    id: 'PRJ-06',
    slug: 'weision',
    title: 'WEISION',
    category: 'Intelligent Machines and Edge AI',
    year: '2025',
    description:
      'An integrated system for vision-based produce identification, weight measurement and automated billing.',
    architectureNotes:
      'Unifies on-device YOLOv8 produce classification on Raspberry Pi with load-cell weight sensing and an automated checkout pipeline.',
    illustration: 'edge-vision-scale',
    recognition: {
      label: 'SLAAI Best AI Project Awards 2025 Finalist',
      tier: 'finalist',
    },
    concepts: ['Computer vision', 'YOLOv8', 'Raspberry Pi', 'Sensors', 'Hardware integration'],
    repoUrl: 'https://github.com/Denuwan392/cdaks_hardware_projects1',
    repoStatus: 'public',
  },
];

export const additionalProjects: readonly AdditionalProject[] = [
  {
    id: 'ADD-01',
    slug: 'leadership-expert-system',
    title: 'Leadership Expert System',
    focus: 'Knowledge-based decision support using structured rule inference.',
    domain: 'Knowledge Systems',
    repoUrl: 'https://github.com/Denuwan392/leadership_expert_system',
    repoStatus: 'public',
  },
  {
    id: 'ADD-02',
    slug: 'speechinsight',
    title: 'SpeechInSight',
    focus: 'Speech processing and structured analysis of meeting conversations.',
    domain: 'Speech & Language',
    repoUrl: 'https://github.com/silham/Speach-Insight',
    repoStatus: 'public',
  },
  {
    id: 'ADD-03',
    slug: 'emergency-response-optimization',
    title: 'Emergency Response Optimization',
    focus: 'Multi-agent coordination for dynamic emergency resource allocation.',
    domain: 'Multi-Agent Systems',
    repoUrl: 'https://github.com/Denuwan392/multi_agent_emergency_response_optimization',
    repoStatus: 'public',
  },
  {
    id: 'ADD-04',
    slug: 'dementia-risk-pipeline',
    title: 'Dementia Risk Pipeline',
    focus: 'Machine learning pipeline for clinical risk factor assessment.',
    domain: 'Statistical Learning',
    repoUrl: 'https://github.com/Denuwan392/dementia-risk-pipeline',
    repoStatus: 'public',
  },
  {
    id: 'ADD-05',
    slug: 'deutsch-recall',
    title: 'Deutsch Recall',
    focus: 'Spaced-repetition memory scheduling for German language acquisition.',
    domain: 'Adaptive Learning',
    repoStatus: 'private',
  },
];

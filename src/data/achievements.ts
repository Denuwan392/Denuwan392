export interface AchievementItem {
  id: string;
  year: string;
  competition: string;
  distinction: string;
  project: string;
  tier: 'runner-up' | 'finalist';
  note?: string;
}

export const achievements: readonly AchievementItem[] = [
  {
    id: 'REC-01',
    year: '2026',
    competition: 'Jaseci Labs AI Hackathon 2026',
    distinction: '2nd Runner-up',
    project: 'SafeRata',
    tier: 'runner-up',
    note: 'Multi-agent foreign recruitment verification',
  },
  {
    id: 'REC-02',
    year: '2026',
    competition: 'AgentriX 2026',
    distinction: 'Finalist',
    project: 'HomeOS',
    tier: 'finalist',
    note: 'Nine-agent household orchestration',
  },
  {
    id: 'REC-03',
    year: '2025',
    competition: 'Sri Lanka AI Challenge 2025',
    distinction: 'Finalist',
    project: 'Smart Transit Companion',
    tier: 'finalist',
    note: 'Multilingual RAG transit assistant',
  },
  {
    id: 'REC-04',
    year: '2025',
    competition: 'SLAAI Best AI Project Awards 2025',
    distinction: 'Finalist',
    project: 'WEISION',
    tier: 'finalist',
    note: 'Edge vision & automated produce billing',
  },
];

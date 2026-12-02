import rawData from './research.json';

export type PublicationType = 'journal' | 'international' | 'domestic' | 'other';

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  date: string;
  pages?: string;
  type?: PublicationType;
  peerReviewed?: boolean;
  awards?: string[];
  url?: string;
  doi?: string;
  note?: string;
}

export interface Award {
  name: string;
  title: string;
  association: string;
  date: string;
  firstAuthor?: boolean;
  url?: string;
}

export interface Membership {
  name: string;
  since: string;
  until?: string;
}

export interface ResearchData {
  researchmapUrl: string;
  publications: Publication[];
  awards: Award[];
  memberships: Membership[];
}

export const researchData: ResearchData = rawData as ResearchData;

const SELF_NAME_PATTERNS = ['倉本 大資', '倉本大資', 'Daisuke Kuramoto', 'KURAMOTO Daisuke'];

export function isSelfAuthor(name: string): boolean {
  const normalized = name.trim();
  return SELF_NAME_PATTERNS.some((pattern) => normalized === pattern);
}

export function formatYearMonth(date: string): string {
  const [year, month] = date.split('-');
  if (!year) return date;
  return month ? `${year}.${month}` : year;
}

export function getSortedPublications(): Publication[] {
  return [...researchData.publications].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublicationsByYear(): Array<{ year: string; items: Publication[] }> {
  const sorted = getSortedPublications();
  const map = new Map<string, Publication[]>();
  for (const item of sorted) {
    const year = item.date.slice(0, 4) || 'Other';
    const list = map.get(year) ?? [];
    list.push(item);
    map.set(year, list);
  }
  return Array.from(map.entries()).map(([year, items]) => ({ year, items }));
}

export function getSortedAwards(): Award[] {
  return [...researchData.awards].sort((a, b) => b.date.localeCompare(a.date));
}

export const PUBLICATION_TYPE_LABELS: Record<PublicationType, string> = {
  journal: '学術論文',
  international: '国際会議',
  domestic: '国内会議・研究会',
  other: 'その他',
};

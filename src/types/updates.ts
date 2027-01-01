export type ItemType =
  | 'FEATURE'
  | 'BUG_FIX'
  | 'IMPROVEMENT'
  | 'DOCUMENTATION'
  | 'SECURITY'
  | 'MAINTENANCE'
  | 'COMMUNITY';

export interface UpdateItem {
  text: string;
  link?: string;
  type: ItemType;
}

export interface UpdateCategory {
  title: string;
  items: UpdateItem[];
}

export interface Contributors {
  supportAndCare: string[];
  community?: string[];
}

interface UpdateBase {
  excerpt: string;
  categories: UpdateCategory[];
  contributors: Contributors;
}

export interface MonthlyUpdate extends UpdateBase {
  month: string;
  year: number;
}

export interface ProjectUpdate extends UpdateBase {
  title: string;
  // First and last month of the work as "YYYY-MM". Omit `end` while ongoing.
  start: string;
  end?: string;
}

export type Update = MonthlyUpdate | ProjectUpdate;

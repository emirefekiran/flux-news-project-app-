export interface Article {
  id: string;
  title: string;
  summary: string;
  shortSummary?: string;
  content?: string;
  link: string;
  image?: string | null;
  source: string;
  publishedAt: Date;
  category?: string;
}

export type ArticleCategory = 'all' | 'local' | 'global';

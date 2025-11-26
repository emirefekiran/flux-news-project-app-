export interface Article {
  id: string;
  title: string;
  summary: string;
  shortSummary?: string;
  content?: string;
  link: string;
  image: string | null;
  source: string;
  publishedAt: Date;
  topic: string;
  slug?: string;
}

export const generateSlug = (title: string, id: string): string => {
  const slug = title
    .toLowerCase()
    .replace(/[^\wğüşıöçĞÜŞİÖÇ\s-]/g, '') // Keep Turkish characters
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .substring(0, 60);
  
  return `${slug}-${id.substring(0, 8)}`;
};

export type ArticleCategory = 'all' | 'local' | 'global';

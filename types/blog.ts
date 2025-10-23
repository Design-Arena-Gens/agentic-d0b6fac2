export interface BlogPost {
  id: string;
  title: string;
  content: string;
  summary: string;
  publishedAt: Date;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  slug: string;
  source?: string;
}

export interface NewsSource {
  name: string;
  url: string;
  selector?: string;
}

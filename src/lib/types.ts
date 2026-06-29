export type Project = {
  id: number | string;
  title: string;
  subtitle: string;
  category: string;
  content: string;
  title_en?: string | null;
  title_zh?: string | null;
  subtitle_en?: string | null;
  subtitle_zh?: string | null;
  category_en?: string | null;
  category_zh?: string | null;
  content_en?: string | null;
  content_zh?: string | null;
  image_url?: string | null;
  created_at?: string | null;
};

export type Note = {
  id: number | string;
  title: string;
  tag: string;
  content: string;
  title_en?: string | null;
  title_zh?: string | null;
  tag_en?: string | null;
  tag_zh?: string | null;
  content_en?: string | null;
  content_zh?: string | null;
  created_at?: string | null;
};

export type ResearchItem = {
  id: number | string;
  title: string;
  field: string;
  summary: string;
  content: string;
  status: string;
  title_en?: string | null;
  title_zh?: string | null;
  field_en?: string | null;
  field_zh?: string | null;
  summary_en?: string | null;
  summary_zh?: string | null;
  content_en?: string | null;
  content_zh?: string | null;
  status_en?: string | null;
  status_zh?: string | null;
  image_url?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

export type Lang = 'en' | 'zh';

export type ActionResult = {
  success: boolean;
  error?: string;
};

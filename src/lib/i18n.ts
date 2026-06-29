import type { Lang, Note, Project, ResearchItem } from './types';

type MaybeText = string | null | undefined;

const legacyText: Record<string, { en: string; zh: string }> = {
  'AI 伺服器機台液冷效能優化與流量動態控制研究。': {
    en: 'A liquid-cooling optimization and adaptive flow-control study for AI server systems.',
    zh: 'AI 伺服器機台液冷效能優化與流量動態控制研究。',
  },
  '基於雲端架構的數據流優化與自動化部署方案。': {
    en: 'A cloud architecture project for data-flow optimization and automated deployment.',
    zh: '基於雲端架構的數據流優化與自動化部署方案。',
  },
  '詳細研究內容...': {
    en: 'Detailed research notes and implementation context will be edited from the admin console.',
    zh: '詳細研究內容...',
  },
  '詳細專案內容...': {
    en: 'Detailed project notes and implementation context will be edited from the admin console.',
    zh: '詳細專案內容...',
  },
  '卡諾圖與最簡積之和優化筆記，先使用...': {
    en: 'Notes on Karnaugh maps and sum-of-products logic optimization.',
    zh: '卡諾圖與最簡積之和優化筆記，先使用...',
  },
  '分布式系統共識演算法筆記...': {
    en: 'Notes on consensus algorithms in distributed systems.',
    zh: '分布式系統共識演算法筆記...',
  },
};

function clean(value: MaybeText) {
  return typeof value === 'string' && value.trim() ? value.trim() : '';
}

function choose(lang: Lang, localized: MaybeText, fallback: MaybeText, alternate?: MaybeText) {
  const direct = clean(localized);
  if (direct) return direct;

  const fallbackText = clean(fallback);
  if (fallbackText && legacyText[fallbackText]) {
    return legacyText[fallbackText][lang];
  }
  if (fallbackText) return fallbackText;

  return clean(alternate);
}

export function normalizeLang(value?: string | string[] | null): Lang {
  return value === 'zh' ? 'zh' : 'en';
}

export function langHref(lang: Lang, hash = '') {
  return `/?lang=${lang}${hash}`;
}

export function detailHref(path: string, lang: Lang) {
  return `${path}?lang=${lang}`;
}

export function formatDate(value: MaybeText, lang: Lang) {
  if (!value) return lang === 'zh' ? '無日期' : 'No date';

  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-TW' : 'en', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(new Date(value));
}

export function localizeProject(project: Project, lang: Lang) {
  return {
    id: project.id,
    title: choose(lang, project[`title_${lang}`], project.title, project.title_en || project.title_zh),
    subtitle: choose(
      lang,
      project[`subtitle_${lang}`],
      project.subtitle,
      project.subtitle_en || project.subtitle_zh
    ),
    category: choose(
      lang,
      project[`category_${lang}`],
      project.category,
      project.category_en || project.category_zh
    ),
    content: choose(
      lang,
      project[`content_${lang}`],
      project.content,
      project.content_en || project.content_zh
    ),
    image_url: project.image_url,
    created_at: project.created_at,
  };
}

export function localizeNote(note: Note, lang: Lang) {
  return {
    id: note.id,
    title: choose(lang, note[`title_${lang}`], note.title, note.title_en || note.title_zh),
    tag: choose(lang, note[`tag_${lang}`], note.tag, note.tag_en || note.tag_zh),
    content: choose(lang, note[`content_${lang}`], note.content, note.content_en || note.content_zh),
    created_at: note.created_at,
  };
}

export function localizeResearch(item: ResearchItem, lang: Lang) {
  return {
    id: item.id,
    title: choose(lang, item[`title_${lang}`], item.title, item.title_en || item.title_zh),
    field: choose(lang, item[`field_${lang}`], item.field, item.field_en || item.field_zh),
    summary: choose(lang, item[`summary_${lang}`], item.summary, item.summary_en || item.summary_zh),
    content: choose(lang, item[`content_${lang}`], item.content, item.content_en || item.content_zh),
    status: choose(lang, item[`status_${lang}`], item.status, item.status_en || item.status_zh),
    image_url: item.image_url,
    created_at: item.created_at,
    updated_at: item.updated_at,
  };
}

import { getPublicSupabase } from './supabase';
import type { Note, Project, ResearchItem } from './types';

const fallbackResearchItems: ResearchItem[] = [
  {
    id: 1,
    title: 'Liquid-Cooling Flow Control Study',
    field: 'Thermal Control',
    summary: 'A student research direction on stable liquid-cooling loops and adaptive flow control.',
    content:
      'This research project records my current questions around liquid-cooling control: how to observe loop behavior, how to adjust flow rate under changing load, and how to document experiment results clearly enough to improve the next design.',
    status: 'Active',
    title_en: 'Liquid-Cooling Flow Control Study',
    title_zh: '液冷流量控制研究',
    field_en: 'Thermal Control',
    field_zh: '液冷控制',
    summary_en: 'A student research direction on stable liquid-cooling loops and adaptive flow control.',
    summary_zh: '以學生研究角度整理液冷循環穩定性與流量動態控制的方向。',
    content_en:
      'This research project records my current questions around liquid-cooling control: how to observe loop behavior, how to adjust flow rate under changing load, and how to document experiment results clearly enough to improve the next design.',
    content_zh:
      '這個研究專案記錄我目前對液冷控制的問題：如何觀察循環狀態、如何在負載變化時調整流量，以及如何把實驗結果整理成能改進下一版設計的資料。',
    status_en: 'Active',
    status_zh: '進行中',
    image_url: null,
    created_at: '2026-06-29T00:00:00.000Z',
    updated_at: '2026-06-29T00:00:00.000Z',
  },
];

function isMissingTable(error: { code?: string; message?: string } | null) {
  const message = error?.message?.toLowerCase() || '';

  return (
    error?.code === '42P01' ||
    error?.code === 'PGRST205' ||
    message.includes('does not exist') ||
    message.includes('could not find the table') ||
    message.includes('schema cache')
  );
}

function isRecoverableReadError(error: { code?: string; message?: string } | null) {
  return Boolean(
    isMissingTable(error) ||
      error?.message?.toLowerCase().includes('fetch failed') ||
      error?.message?.toLowerCase().includes('failed to fetch')
  );
}

export async function getProjects(): Promise<Project[]> {
  const { data, error } = await getPublicSupabase()
    .from('projects')
    .select('*')
    .order('id', { ascending: false });

  if (isRecoverableReadError(error)) return [];
  if (error) throw new Error(error.message);
  return (data || []) as Project[];
}

export async function getProjectById(id: string): Promise<Project | null> {
  const { data, error } = await getPublicSupabase()
    .from('projects')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return null;
  return data as Project | null;
}

export async function getNotes(): Promise<Note[]> {
  const { data, error } = await getPublicSupabase()
    .from('notes')
    .select('*')
    .order('id', { ascending: false });

  if (isRecoverableReadError(error)) return [];
  if (error) throw new Error(error.message);
  return (data || []) as Note[];
}

export async function getNoteById(id: string): Promise<Note | null> {
  const { data, error } = await getPublicSupabase()
    .from('notes')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return null;
  return data as Note | null;
}

export async function getResearchItems(): Promise<ResearchItem[]> {
  const { data, error } = await getPublicSupabase()
    .from('research_items')
    .select('*')
    .order('updated_at', { ascending: false });

  if (isRecoverableReadError(error)) return fallbackResearchItems;
  if (error) throw new Error(error.message);

  return data && data.length > 0 ? (data as ResearchItem[]) : fallbackResearchItems;
}

export async function getResearchById(id: string): Promise<ResearchItem | null> {
  const { data, error } = await getPublicSupabase()
    .from('research_items')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return fallbackResearchItems.find((item) => item.id.toString() === id) || null;
  return (data as ResearchItem | null) || fallbackResearchItems.find((item) => item.id.toString() === id) || null;
}

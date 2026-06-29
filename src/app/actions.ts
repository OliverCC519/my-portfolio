'use server';

import { revalidatePath } from 'next/cache';
import { getAdminSupabase } from '@/src/lib/supabase';
import type { ActionResult } from '@/src/lib/types';

type TableName = 'projects' | 'notes' | 'research_items';

function isAuthorized(passwordInput: string) {
  return Boolean(process.env.ADMIN_PASSWORD) && passwordInput === process.env.ADMIN_PASSWORD;
}

function readRequired(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${key} is required`);
  }

  return value.trim();
}

function readOptional(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function actionError(error: unknown) {
  if (error instanceof Error) {
    return { success: false, error: error.message };
  }

  return { success: false, error: 'Unable to save this record.' };
}

async function saveRecord(table: TableName, id: string | null, payload: Record<string, string | null>) {
  const supabase = getAdminSupabase();

  if (id) {
    return supabase.from(table).upsert([{ id, ...payload }]);
  }

  return supabase.from(table).insert([payload]);
}

function revalidatePortfolio() {
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/projects/[id]', 'page');
  revalidatePath('/notes/[id]', 'page');
  revalidatePath('/research/[id]', 'page');
}

export async function saveProject(
  formData: FormData,
  passwordInput: string
): Promise<ActionResult> {
  if (!isAuthorized(passwordInput)) {
    return { success: false, error: 'Invalid admin password.' };
  }

  try {
    const titleEn = readRequired(formData, 'title_en');
    const titleZh = readRequired(formData, 'title_zh');
    const subtitleEn = readRequired(formData, 'subtitle_en');
    const subtitleZh = readRequired(formData, 'subtitle_zh');
    const categoryEn = readRequired(formData, 'category_en');
    const categoryZh = readRequired(formData, 'category_zh');
    const contentEn = readRequired(formData, 'content_en');
    const contentZh = readRequired(formData, 'content_zh');
    const id = readOptional(formData, 'id');

    const project = {
      title: titleEn,
      subtitle: subtitleEn,
      category: categoryEn,
      content: contentEn,
      title_en: titleEn,
      title_zh: titleZh,
      subtitle_en: subtitleEn,
      subtitle_zh: subtitleZh,
      category_en: categoryEn,
      category_zh: categoryZh,
      content_en: contentEn,
      content_zh: contentZh,
      image_url: readOptional(formData, 'image_url'),
    };

    const { error } = await saveRecord('projects', id, project);
    if (error) return { success: false, error: error.message };

    revalidatePortfolio();
    return { success: true };
  } catch (error) {
    return actionError(error);
  }
}

export async function saveNote(formData: FormData, passwordInput: string): Promise<ActionResult> {
  if (!isAuthorized(passwordInput)) {
    return { success: false, error: 'Invalid admin password.' };
  }

  try {
    const titleEn = readRequired(formData, 'title_en');
    const titleZh = readRequired(formData, 'title_zh');
    const tagEn = readRequired(formData, 'tag_en');
    const tagZh = readRequired(formData, 'tag_zh');
    const contentEn = readRequired(formData, 'content_en');
    const contentZh = readRequired(formData, 'content_zh');
    const id = readOptional(formData, 'id');

    const note = {
      title: titleEn,
      tag: tagEn,
      content: contentEn,
      title_en: titleEn,
      title_zh: titleZh,
      tag_en: tagEn,
      tag_zh: tagZh,
      content_en: contentEn,
      content_zh: contentZh,
    };

    const { error } = await saveRecord('notes', id, note);
    if (error) return { success: false, error: error.message };

    revalidatePortfolio();
    return { success: true };
  } catch (error) {
    return actionError(error);
  }
}

export async function saveResearch(
  formData: FormData,
  passwordInput: string
): Promise<ActionResult> {
  if (!isAuthorized(passwordInput)) {
    return { success: false, error: 'Invalid admin password.' };
  }

  try {
    const titleEn = readRequired(formData, 'title_en');
    const titleZh = readRequired(formData, 'title_zh');
    const fieldEn = readRequired(formData, 'field_en');
    const fieldZh = readRequired(formData, 'field_zh');
    const summaryEn = readRequired(formData, 'summary_en');
    const summaryZh = readRequired(formData, 'summary_zh');
    const contentEn = readRequired(formData, 'content_en');
    const contentZh = readRequired(formData, 'content_zh');
    const statusEn = readRequired(formData, 'status_en');
    const statusZh = readRequired(formData, 'status_zh');
    const id = readOptional(formData, 'id');

    const research = {
      title: titleEn,
      field: fieldEn,
      summary: summaryEn,
      content: contentEn,
      status: statusEn,
      title_en: titleEn,
      title_zh: titleZh,
      field_en: fieldEn,
      field_zh: fieldZh,
      summary_en: summaryEn,
      summary_zh: summaryZh,
      content_en: contentEn,
      content_zh: contentZh,
      status_en: statusEn,
      status_zh: statusZh,
      image_url: readOptional(formData, 'image_url'),
      updated_at: new Date().toISOString(),
    };

    const { error } = await saveRecord('research_items', id, research);
    if (error) return { success: false, error: error.message };

    revalidatePortfolio();
    return { success: true };
  } catch (error) {
    return actionError(error);
  }
}

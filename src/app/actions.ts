// src/app/actions.ts
'use server';

import { supabase } from '../lib/supabase';
import { revalidatePath } from 'next/cache';

// --- 讀取資料列表 (Read All) ---

export async function getProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('id', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}

export async function getNotes() {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('id', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}

// 🍏【新增】讀取單一資料的函式 (Read One)

export async function getProjectById(id: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return null;
  return data;
}

export async function getNoteById(id: string) {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .eq('id', id)
    .single();
  if (error) return null;
  return data;
}

// --- 寫入資料 (Create) ---

export async function createProject(formData: FormData, passwordInput: string) {
  if (passwordInput !== process.env.ADMIN_PASSWORD) {
    return { success: false, error: '後台密碼錯誤！' };
  }

  const title = formData.get('title') as string;
  const subtitle = formData.get('subtitle') as string;
  const category = formData.get('category') as string;
  const content = formData.get('content') as string;
  const image_url = formData.get('image_url') as string;

  const { error } = await supabase
    .from('projects')
    .insert([{ title, subtitle, category, content, image_url }]);

  if (error) return { success: false, error: error.message };

  revalidatePath('/');
  return { success: true };
}

export async function createNote(formData: FormData, passwordInput: string) {
  if (passwordInput !== process.env.ADMIN_PASSWORD) {
    return { success: false, error: '後台密碼錯誤！' };
  }

  const title = formData.get('title') as string;
  const tag = formData.get('tag') as string;
  const content = formData.get('content') as string;

  const { error } = await supabase
    .from('notes')
    .insert([{ title, tag, content }]);

  if (error) return { success: false, error: error.message };

  revalidatePath('/');
  return { success: true };
}

// src/app/admin/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createProject, createNote } from '../actions';
import Link from 'next/link';

export default function AdminPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState({ success: false, message: '' });

  const handleProjectSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ success: false, message: '提交中...' });
    const formData = new FormData(e.currentTarget);
    const result = await createProject(formData, password);

    if (result.success) {
      setStatus({ success: true, message: '專案新增成功！' });
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } else {
      setStatus({ success: false, message: result.error || '新增失敗' });
    }
  };

  const handleNoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ success: false, message: '提交中...' });
    const formData = new FormData(e.currentTarget);
    const result = await createNote(formData, password);

    if (result.success) {
      setStatus({ success: true, message: '筆記新增成功！' });
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } else {
      setStatus({ success: false, message: result.error || '新增失敗' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] py-12 px-6 text-[#1d1d1f]">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[#e8e8ed]">
        
        {/* 返回前台 */}
        <div className="mb-8">
          <Link href="/" className="text-[#0071e3] text-sm font-medium hover:underline">← 返回首頁</Link>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight mb-8 text-[#1d1d1f]">系統管理員後台</h1>

        {/* 驗證區 */}
        <div className="mb-10 bg-[#f5f5f7] p-6 rounded-2xl border border-[#e8e8ed]">
          <label className="block text-xs font-bold text-[#86868b] uppercase tracking-wider mb-2">後台管理密碼</label>
          <input 
            type="password" 
            placeholder="請輸入本地環境設定的 ADMIN_PASSWORD" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-[#d2d2d7] bg-white text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-sm placeholder-[#86868b]"
          />
        </div>

        {/* 提示訊息 */}
        {status.message && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${status.success ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {status.message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* 新增專案表單 */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold border-b pb-2 text-[#1d1d1f] border-[#e8e8ed]">新增專案 Showcase</h2>
            <form onSubmit={handleProjectSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">專案名稱</label>
                <input required name="title" type="text" className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">副標題簡介</label>
                <input required name="subtitle" type="text" className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">分類標籤 (e.g., Cloud, Hardware)</label>
                <input required name="category" type="text" className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">專案詳細介紹 (Markdown)</label>
                <textarea required name="content" rows={4} className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">圖片 URL (選填)</label>
                <input name="image_url" type="text" className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <button type="submit" className="w-full bg-[#0071e3] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0077ed] transition-colors shadow-sm">
                發布新專案
              </button>
            </form>
          </div>

          {/* 新增筆記表單 */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold border-b pb-2 text-[#1d1d1f] border-[#e8e8ed]">新增筆記 Note</h2>
            <form onSubmit={handleNoteSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">筆記標題</label>
                <input required name="title" type="text" className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">筆記分類標籤</label>
                <input required name="tag" type="text" className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#86868b] mb-1">詳細筆記內容</label>
                <textarea required name="content" rows={6} className="w-full px-3 py-2 rounded-lg border border-[#d2d2d7] bg-white text-[#1d1d1f] text-sm focus:outline-none focus:ring-1 focus:ring-[#0071e3]" />
              </div>
              <button type="submit" className="w-full bg-[#1d1d1f] text-white py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm">
                發布新筆記
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}

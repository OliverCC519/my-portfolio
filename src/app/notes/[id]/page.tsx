// src/app/notes/[id]/page.tsx

/**
 * 💡 蘋果風格極簡筆記詳細頁面
 * ⚠️【本機部署步驟】：
 * 當您將此檔案複製到本機後，請執行以下兩步，即可串接 Supabase 真實資料庫：
 * 1. 解開下方「第一部分：本機 Next.js 專用導入」的註解。
 * 2. 將下方「第二部分：預覽環境相容與模擬寫法」整段刪除或註解掉。
 */

// =================================================================
// 1. 【第一部分】本機 Next.js 專用導入 (請在本機專案中解開此段註解)
// =================================================================
import { getNoteById } from '../../actions';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// =================================================================
// 2. 【第二部分】預覽環境相容與模擬寫法 (本機部署時請註解或刪除此段)
// =================================================================
// const Link = ({ href, children, ...props }: any) => (
//   <a href={href} {...props}>{children}</a>
// );
// const notFound = () => {
//   console.log("觸發了 404 頁面");
// };

// // 智慧型動態模擬筆記資料庫 (根據 ID 傳回對應筆記內容)
// const getNoteById = async (id: string) => {
//   const mockNotes: Record<string, any> = {
//     "1": {
//       id: "1",
//       title: "Notes on Consensus Algorithms",
//       tag: "Distributed Systems",
//       created_at: "2026-06-25T15:30:00.000Z",
//       content: `在分布式系統中，如何讓多個獨立的節點對某個決策達成一致，是極具挑戰性的課題。這就是共識演算法（Consensus Algorithms）的核心使命。\n\n### 常見共識演算法分類：\n1. **Paxos**：最經典但理解難度極高的共識演算法。\n2. **Raft**：以可理解性（Understandability）為出發點設計，將共識拆解成「領袖選舉」、「日誌複製」與「安全性」三大模組。\n3. **PBFT**：拜占庭容錯演算法，適用於存在惡意節點的聯盟鏈或去中心化系統。`
//     },
//     "2": {
//       id: "2",
//       title: "K-Map & SOP Logic Optimization",
//       tag: "Digital Logic",
//       created_at: "2026-06-26T08:00:00.000Z",
//       content: `卡諾圖（Karnaugh Map，K-Map）是邏輯設計中極其強大的視覺化簡化工具。\n\n### 簡化核心步驟：\n1. **填入二進制狀態**：將真值表的輸出對應填入 K-Map 中，相鄰格之間僅能有 1 個位元變更（格雷碼順序）。\n2. **圈選相鄰群組**：以 2 的冪次方大小（1, 2, 4, 8, 16）圈選相鄰的 1，圈選範圍愈大，簡化出來的乘積項（Product Term）就愈精簡。\n3. **寫出最簡 SOP**：將所有圈選結果相加，即為最簡的積之和（Sum of Products）表達式。`
//     }
//   };
  
//   return mockNotes[id] || null;
// };
// =================================================================

export const revalidate = 0;

export default async function NoteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. 解開非同步 Promise 參數以相容 Next.js 15/16+
  const { id } = await params;
  
  // 2. 獲取對應 ID 的筆記資料
  const note = await getNoteById(id);

  if (!note) {
    notFound();
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-[#1d1d1f]">
        <h1 className="text-6xl font-extrabold tracking-tight">404</h1>
        <p className="text-lg text-[#86868b] mt-4">抱歉，找不到該筆記內容。</p>
        <Link href="/" className="text-[#0071e3] hover:underline mt-6">← 返回首頁</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] antialiased">
      {/* 導航列 */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-[#f5f5f7] px-8 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-xl tracking-tight hover:opacity-80">Oliver Chen</Link>
        <Link href="/" className="text-sm font-medium text-[#0071e3] hover:underline">← 返回首頁</Link>
      </nav>

      {/* 蘋果風極簡筆記內文 */}
      <main className="max-w-2xl mx-auto px-6 py-20">
        <article className="space-y-6">
          <div className="flex items-center gap-4 text-xs text-[#86868b]">
            <span>{note.created_at ? new Date(note.created_at).toLocaleDateString('zh-TW') : ''}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d2d2d7]"></span>
            <span className="font-semibold text-[#1d1d1f] bg-[#f5f5f7] px-2.5 py-0.5 rounded-full">{note.tag}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-snug">
            {note.title}
          </h1>

          <div className="border-t border-[#f5f5f7] pt-8 mt-4"></div>

          <div className="text-base md:text-lg leading-relaxed text-[#1d1d1f] space-y-6 whitespace-pre-wrap font-sans">
            {note.content}
          </div>
        </article>
      </main>

      {/* 頁尾 */}
      <footer className="border-t border-[#f5f5f7] py-8 text-center text-xs text-[#86868b] bg-[#f5f5f7]/50 mt-20">
        <p>Oliver Chen © 2026. All rights reserved.</p>
      </footer>
    </div>
  );
}

// src/app/projects/[id]/page.tsx

/**
 * 💡 蘋果風格極簡專案詳細頁面
 * ⚠️【本機部署步驟】：
 * 當您將此檔案複製到本機後，請執行以下兩步，即可串接 Supabase 真實資料庫：
 * 1. 解開下方「第一部分：本機 Next.js 專用導入」的註解。
 * 2. 將下方「第二部分：預覽環境相容與模擬寫法」整段刪除或註解掉。
 */

// =================================================================
// 1. 【第一部分】本機 Next.js 專用導入 (請在本機專案中解開此段註解)
// =================================================================
import { getProjectById } from '../../actions';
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

// // 智慧型動態模擬專案資料庫 (根據 ID 傳回對應內容，避免重疊)
// const getProjectById = async (id: string) => {
//   const mockProjects: Record<string, any> = {
//     "1": {
//       id: "1",
//       title: "Project: Atlas (Cloud Infra)",
//       subtitle: "基於雲端架構的數據流優化與自動化部署方案。",
//       category: "Cloud",
//       image_url: "",
//       content: `### 專案概述\nProject Atlas 是一個針對大規模高吞吐量數據流所設計的雲端基礎架構優化方案。本專案旨在解決多節點叢集部署時的網路延遲與資料同步瓶頸。\n\n### 核心技術實作\n1. **自動化 CI/CD 部署**：利用 Terraform 與 GitHub Actions 實現基礎設施即代碼（IaC）。\n2. **數據流監控**：整合 Prometheus 與 Grafana 實時動態追蹤節點健康度。\n3. **負載平衡調整**：優化 Nginx 負載分配機制，提升伺服器反應速率達 35%。`
//     },
//     "2": {
//       id: "2",
//       title: "Automated Cooling System",
//       subtitle: "AI 伺服器機台液冷效能優化與流量動態控制研究。",
//       category: "Thermal",
//       image_url: "",
//       content: `### 研究與開發背景\n隨著 AI 運算需求爆發，伺服器晶片的發熱量急劇上升。傳統風冷已無法滿足散熱需求，液冷循環系統（Liquid Cooling）成為新一代伺服器機房的標配。\n\n### 系統特點與優化項目\n- **動態流量控制**：根據 CPU/GPU 核心溫度，透過 PID 演算法動態調節水泵轉速。\n- **熱力模擬分析**：建立微管道散熱模型，將晶片表面溫差控制在 ±2°C 以內。\n- **節能成效**：相較於傳統恆定流量冷卻，新系統可降低泵浦功耗約 40%。`
//     }
//   };
  
//   return mockProjects[id] || null; // 找不到則傳回 null，觸發 404
// };
// =================================================================

export const revalidate = 0;

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. 解開非同步 Promise 參數以相容 Next.js 15/16+
  const { id } = await params;
  
  // 2. 獲取對應 ID 的專案資料
  const project = await getProjectById(id);

  if (!project) {
    notFound();
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-[#1d1d1f]">
        <h1 className="text-6xl font-extrabold tracking-tight">404</h1>
        <p className="text-lg text-[#86868b] mt-4">抱歉，找不到該專案項目。</p>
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

      {/* 蘋果美學內文區 */}
      <main className="max-w-3xl mx-auto px-6 py-20">
        <div className="space-y-6">
          <span className="text-sm font-bold text-[#0071e3] bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            {project.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mt-4">
            {project.title}
          </h1>
          <p className="text-lg text-[#86868b] leading-relaxed border-b border-[#f5f5f7] pb-8">
            {project.subtitle}
          </p>

          {/* 專案圖片 */}
          {project.image_url && (
            <div className="w-full h-80 md:h-[400px] rounded-3xl overflow-hidden bg-[#f5f5f7] border border-[#e8e8ed] my-8">
              <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* 專案正文 */}
          <div className="text-base md:text-lg leading-relaxed text-[#1d1d1f] space-y-6 pt-6 whitespace-pre-wrap font-sans">
            {project.content}
          </div>
        </div>
      </main>

      {/* 頁尾 */}
      <footer className="border-t border-[#f5f5f7] py-8 text-center text-xs text-[#86868b] bg-[#f5f5f7]/50 mt-20">
        <p>Oliver Chen © 2026. All rights reserved.</p>
      </footer>
    </div>
  );
}

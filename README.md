# Oliver Chen Portfolio

Oliver Chen 的個人作品集網站，使用 Next.js、Supabase 與 Vercel 建立。這個 repo 記錄一個學生 portfolio 如何從靜態頁面整理成可維護的內容系統：首頁展示個人介紹、研究方向、專案與筆記，後台可管理 Research、Projects、Notes，並透過 GitHub 與 Vercel 完成預覽和正式部署。

Production site: https://my-portfolio-oliverchen.vercel.app/

## 專案目標

這個網站不是一般模板式履歷頁，而是以「學生作品集 + 工程學習紀錄」為核心，呈現：

- 個人介紹與目前學習方向
- 目前研究 Research
- 專案 Projects
- 學習筆記 Notes
- 聯絡方式 Contact
- 中英文雙語切換
- 後台新增與編輯內容

網站內容聚焦在 Web、系統設計、液冷控制、數位邏輯與分散式系統等學習與實作方向。

## 技術架構

```text
Next.js App Router
  |
  |-- public pages
  |   |-- /                  首頁與雙語內容
  |   |-- /projects/[id]     專案詳情頁
  |   |-- /research/[id]     研究詳情頁
  |   |-- /notes/[id]        筆記詳情頁
  |
  |-- admin
  |   |-- /admin             後台內容管理
  |   |-- server actions     新增與更新資料
  |
  |-- Supabase
  |   |-- projects
  |   |-- research_items
  |   |-- notes
  |
  |-- Vercel
      |-- Preview deployments
      |-- Production deployment
```

## 使用技術

- Next.js 16 App Router
- React 19
- TypeScript
- Supabase Database
- Supabase Row Level Security
- Vercel Deployment
- GitHub Pull Request workflow

## 網頁功能

### 首頁

首頁採用白底黑字與細格線視覺，搭配工程藍與青綠色作為重點色。版面包含：

- About：個人照片、簡介、目前學習方向
- Research：目前研究卡片，可進入詳情頁
- Projects：作品卡片與 Read more 連結
- Notes：學習筆記列表與分類篩選
- Contact：Email、GitHub、LinkedIn 按鈕

### 雙語切換

網站支援：

```text
?lang=en
?lang=zh
```

首頁、列表、詳情頁與後台介面都會依照語言參數切換。資料表採用同表雙語欄位，例如：

```text
title_en / title_zh
content_en / content_zh
summary_en / summary_zh
```

### 詳情頁

每一種內容都有獨立頁面：

- `/projects/[id]`
- `/research/[id]`
- `/notes/[id]`

詳情頁保留語言切換與返回首頁導覽，讓內容可以從首頁卡片延伸成完整作品紀錄。

### 後台管理

`/admin` 提供簡單內容管理功能：

- 新增 Research
- 新增 Project
- 新增 Note
- 編輯既有內容
- 管理中英文欄位
- 使用 `ADMIN_PASSWORD` 進行第一層後台驗證

寫入資料時使用 server-side Supabase client 與 `SUPABASE_SERVICE_ROLE_KEY`，避免把高權限 key 暴露到前端。

## Supabase 設計

主要資料表：

- `projects`
- `research_items`
- `notes`

SQL migration 放在：

```text
supabase/portfolio_content.sql
```

這份 SQL 會建立或更新資料表、補上雙語欄位、啟用 RLS，並設定公開讀取政策。

安全策略：

- public visitor 可以讀取 projects、research_items、notes
- anon 不可 insert / update / delete
- 後台寫入使用 server-side `SUPABASE_SERVICE_ROLE_KEY`
- service role key 不可放入 `NEXT_PUBLIC_`，也不可 commit 到 GitHub

## 環境變數

本機開發需要建立 `.env.local`：

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
```

Vercel 也需要設定相同變數，其中：

- `NEXT_PUBLIC_SUPABASE_URL` 可用於前端
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` 可用於前端公開讀取
- `SUPABASE_SERVICE_ROLE_KEY` 只能放在 Vercel Environment Variables
- `ADMIN_PASSWORD` 只能放在環境變數中

## 本機開發

```powershell
npm.cmd install
npm.cmd run dev
```

開啟：

```text
http://localhost:3000
```

常用檢查：

```powershell
npm.cmd run lint
npm.cmd run build
```

## 部署流程

本專案使用 GitHub 連接 Vercel 的部署流程。

1. 在本機建立功能分支
2. 完成修改並執行 lint / build
3. push 到 GitHub
4. Vercel 自動建立 Preview Deployment
5. 確認 Preview 網站
6. 合併 Pull Request 到 `main`
7. Vercel 自動更新 Production Deployment

這個流程讓每次更新都可以先看預覽版，再決定是否正式上線。

## 主要檔案

```text
src/app/page.tsx                 首頁
src/app/projects/[id]/page.tsx   專案詳情頁
src/app/research/[id]/page.tsx   研究詳情頁
src/app/notes/[id]/page.tsx      筆記詳情頁
src/app/admin/page.tsx           後台頁面
src/app/admin/AdminEditor.tsx    後台編輯器
src/app/actions.ts               server actions
src/lib/data.ts                  Supabase 讀取邏輯
src/lib/i18n.ts                  雙語內容整理
src/lib/supabase.ts              Supabase client
src/lib/types.ts                 共用型別
supabase/portfolio_content.sql   Supabase schema 與 RLS
```

## AI 協作聲明

此網站由 Oliver Chen 主導設計方向、內容需求與功能驗收，並在製作過程中與 Gemini、ChatGPT、Codex 共同協作完成。

AI 工具主要協助：

- 網站資訊架構整理
- 雙語內容與 README 撰寫
- Next.js 前端實作
- Supabase 資料模型與 RLS 規劃
- Vercel Preview / Production 部署流程整理
- 程式碼檢查與迭代修改

所有網站定位、個人內容、最終功能取捨與上線確認皆由 Oliver Chen 決定。

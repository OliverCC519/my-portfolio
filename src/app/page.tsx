// src/app/page.tsx
import Link from 'next/link';
import { getProjects, getNotes } from './actions';

export const revalidate = 0; // 每次都讀取最新資料

export default async function HomePage() {
  const projects = await getProjects();
  const notes = await getNotes();

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] antialiased">
      
      {/* 1. 導航列 Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-[#f5f5f7] px-8 py-4 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tight hover:opacity-80 cursor-pointer">Oliver Chen</div>
        <div className="flex gap-8 text-sm font-medium text-[#86868b]">
          <a href="#projects" className="hover:text-[#1d1d1f] transition-colors">PROJECTS</a>
          <a href="#research" className="hover:text-[#1d1d1f] transition-colors">RESEARCH</a>
          <a href="#notes" className="hover:text-[#1d1d1f] transition-colors">NOTES</a>
          <Link href="/admin" className="hover:text-[#0071e3] text-xs font-semibold border border-[#0071e3] px-2 py-1 rounded">管理後台</Link>
        </div>
      </nav>

      {/* 2. 蘋果風 英雄區 Hero Section */}
      <section className="max-w-4xl mx-auto text-center pt-32 pb-24 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Building scalable things for real people.
        </h1>
        <p className="text-xl md:text-2xl text-[#86868b] font-normal max-w-2xl mx-auto leading-relaxed">
          系統工程師 | 專注於硬軟體整合、機台液冷循環控制與分布式系統研究。
        </p>
        <div className="mt-10 text-sm text-[#86868b] tracking-widest animate-pulse">
          EXPLORE MY WORK ↓
        </div>
      </section>

      {/* 3. 雙欄排版區 */}
      <main className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 pb-24">
        
        {/* 左側：專案展示 */}
        <section id="projects" className="lg:col-span-2 space-y-8">
          <h2 className="text-xs font-bold tracking-widest text-[#86868b] uppercase">Recent Projects</h2>
          {projects.length === 0 ? (
            <p className="text-[#86868b] text-sm">目前尚無專案，請登入後台新增。</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project: any) => (
                <Link 
                  href={`/projects/${project.id}`}
                  key={project.id} 
                  className="group bg-[#f5f5f7] rounded-2xl p-6 border border-transparent hover:border-[#e8e8ed] transition-all duration-300 hover:-translate-y-1 hover:shadow-sm cursor-pointer block text-left"
                >
                  <div className="h-40 bg-[#e8e8ed] rounded-xl mb-6 flex items-center justify-center text-xs text-[#86868b] group-hover:scale-[1.02] transition-transform duration-300 overflow-hidden">
                    {project.image_url ? (
                      <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <span>[ 項目預覽圖 ]</span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-[#0071e3] bg-blue-50 px-2 py-1 rounded-md">{project.category}</span>
                  <h3 className="text-xl font-bold mt-3 mb-2 text-[#1d1d1f]">{project.title}</h3>
                  <p className="text-sm text-[#86868b] mb-4 line-clamp-2">{project.subtitle}</p>
                  <span className="text-sm font-medium text-[#0071e3] inline-flex items-center group-hover:underline">
                    Read Details <span className="ml-1">→</span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 右側：研究與筆記 */}
        <section className="space-y-12">
          {/* 研究摘要 */}
          <div id="research" className="space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-[#86868b] uppercase">Current Research</h2>
            <div className="bg-[#f5f5f7] rounded-2xl p-6 border border-[#e8e8ed]">
              <h3 className="font-bold text-base mb-3">AI 機台液冷與熱力動態學</h3>
              <p className="text-sm text-[#86868b] leading-relaxed">
                研究高運算密度 GPU 集群的水冷散熱迴路與動態流量控制，實現系統效率最大化。
              </p>
            </div>
          </div>

          {/* 最新筆記 */}
          <div id="notes" className="space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-[#86868b] uppercase">Latest Notes</h2>
            {notes.length === 0 ? (
              <p className="text-[#86868b] text-sm">目前尚無筆記。</p>
            ) : (
              <div className="space-y-3">
                {notes.map((note: any) => (
                  <Link 
                    href={`/notes/${note.id}`}
                    key={note.id} 
                    className="block p-4 rounded-xl border border-[#f5f5f7] hover:bg-[#f5f5f7] transition-colors cursor-pointer group text-left"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-[#86868b]">
                        {new Date(note.created_at).toLocaleDateString('zh-TW')}
                      </span>
                      <span className="text-[10px] font-medium bg-[#e8e8ed] text-[#1d1d1f] px-2 py-0.5 rounded-full">{note.tag}</span>
                    </div>
                    <h4 className="font-bold text-sm text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors line-clamp-1">{note.title}</h4>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

      </main>

      {/* 4. 底部 Footer */}
      <footer className="border-t border-[#f5f5f7] py-8 text-center text-xs text-[#86868b] bg-[#f5f5f7]/50">
        <p>Connect: <a href="[https://github.com](https://github.com)" className="underline hover:text-[#1d1d1f]">GitHub</a> · <a href="[https://linkedin.com](https://linkedin.com)" className="underline hover:text-[#1d1d1f]">LinkedIn</a> · oliver0909072385@gmail.com</p>
      </footer>
    </div>
  );
}

import Link from 'next/link';
import { getNotes, getProjects, getResearchItems } from '@/src/lib/data';
import { langHref, normalizeLang } from '@/src/lib/i18n';
import type { Lang } from '@/src/lib/types';
import { AdminEditor } from './AdminEditor';

export const revalidate = 0;

const copy = {
  en: { back: 'Back home', title: 'Admin', subtitle: 'Create and edit portfolio content.' },
  zh: { back: '回首頁', title: '後台', subtitle: '新增與編輯作品集內容。' },
} satisfies Record<Lang, Record<string, string>>;

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const query = await searchParams;
  const lang = normalizeLang(query.lang);
  const [projects, notes, researchItems] = await Promise.all([
    getProjects(),
    getNotes(),
    getResearchItems(),
  ]);
  const t = copy[lang];

  return (
    <main className="admin-page">
      <nav className="detail-nav">
        <Link href={langHref(lang)}>Oliver Chen</Link>
        <div className="detail-nav-links">
          <Link href={langHref(lang)}>{t.back}</Link>
          <Link href="/admin?lang=en">EN</Link>
          <Link href="/admin?lang=zh">中文</Link>
        </div>
      </nav>

      <section className="admin-header">
        <p className="section-kicker">{t.title}</p>
        <h1>{t.subtitle}</h1>
      </section>

      <AdminEditor projects={projects} notes={notes} researchItems={researchItems} lang={lang} />
    </main>
  );
}

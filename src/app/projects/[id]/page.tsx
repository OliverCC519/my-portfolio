import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/src/lib/data';
import { langHref, localizeProject, normalizeLang } from '@/src/lib/i18n';
import type { Lang } from '@/src/lib/types';

export const revalidate = 0;

const copy = {
  en: { back: 'Back home', section: 'Projects' },
  zh: { back: '回首頁', section: '專案' },
} satisfies Record<Lang, Record<string, string>>;

export default async function ProjectDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const lang = normalizeLang(query.lang);
  const project = await getProjectById(id);

  if (!project) notFound();

  const t = copy[lang];
  const item = localizeProject(project, lang);

  return (
    <main className="detail-page">
      <nav className="detail-nav">
        <Link href={langHref(lang)}>Oliver Chen</Link>
        <div className="detail-nav-links">
          <Link href={langHref(lang)}>{t.back}</Link>
          <Link href={langHref(lang, '#projects')}>{t.section}</Link>
          <Link href={`/projects/${id}?lang=en`}>EN</Link>
          <Link href={`/projects/${id}?lang=zh`}>中文</Link>
        </div>
      </nav>

      <article className="detail-shell">
        <span className="category-pill">{item.category}</span>
        <h1>{item.title}</h1>
        <p className="detail-summary">{item.subtitle}</p>

        {item.image_url && (
          <div className="detail-image">
            <Image
              src={item.image_url}
              alt={item.title}
              width={1200}
              height={675}
              unoptimized
            />
          </div>
        )}

        <div className="detail-content">{item.content}</div>
      </article>
    </main>
  );
}

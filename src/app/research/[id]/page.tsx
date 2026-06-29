import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getResearchById } from '@/src/lib/data';
import { formatDate, langHref, localizeResearch, normalizeLang } from '@/src/lib/i18n';
import type { Lang } from '@/src/lib/types';

export const revalidate = 0;

const copy = {
  en: { back: 'Back home', section: 'Research', updated: 'Updated' },
  zh: { back: '回首頁', section: '研究', updated: '更新' },
} satisfies Record<Lang, Record<string, string>>;

export default async function ResearchDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const lang = normalizeLang(query.lang);
  const research = await getResearchById(id);

  if (!research) notFound();

  const t = copy[lang];
  const item = localizeResearch(research, lang);

  return (
    <main className="detail-page research-detail-page">
      <nav className="detail-nav">
        <Link href={langHref(lang)}>Oliver Chen</Link>
        <div className="detail-nav-links">
          <Link href={langHref(lang)}>{t.back}</Link>
          <Link href={langHref(lang, '#research')}>{t.section}</Link>
          <Link href={`/research/${id}?lang=en`}>EN</Link>
          <Link href={`/research/${id}?lang=zh`}>中文</Link>
        </div>
      </nav>

      <article className="detail-shell">
        <div className="detail-meta">
          <span className="field-pill">{item.field}</span>
          <span className="research-status">{item.status}</span>
          <time>
            {t.updated} {formatDate(item.updated_at || item.created_at, lang)}
          </time>
        </div>
        <h1>{item.title}</h1>
        <p className="detail-summary">{item.summary}</p>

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

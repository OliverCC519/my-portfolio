import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getNoteById } from '@/src/lib/data';
import { formatDate, langHref, localizeNote, normalizeLang } from '@/src/lib/i18n';
import type { Lang } from '@/src/lib/types';

export const revalidate = 0;

const copy = {
  en: { back: 'Back home', section: 'Notes' },
  zh: { back: '回首頁', section: '筆記' },
} satisfies Record<Lang, Record<string, string>>;

export default async function NoteDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const lang = normalizeLang(query.lang);
  const note = await getNoteById(id);

  if (!note) notFound();

  const t = copy[lang];
  const item = localizeNote(note, lang);

  return (
    <main className="detail-page">
      <nav className="detail-nav">
        <Link href={langHref(lang)}>Oliver Chen</Link>
        <div className="detail-nav-links">
          <Link href={langHref(lang)}>{t.back}</Link>
          <Link href={langHref(lang, '#notes')}>{t.section}</Link>
          <Link href={`/notes/${id}?lang=en`}>EN</Link>
          <Link href={`/notes/${id}?lang=zh`}>中文</Link>
        </div>
      </nav>

      <article className="detail-shell note-detail">
        <div className="detail-meta">
          <time>{formatDate(item.created_at, lang)}</time>
          <span>{item.tag}</span>
        </div>
        <h1>{item.title}</h1>
        <div className="detail-content">{item.content}</div>
      </article>
    </main>
  );
}

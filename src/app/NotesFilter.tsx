'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { detailHref, formatDate } from '@/src/lib/i18n';
import type { Lang } from '@/src/lib/types';

type LocalizedNote = {
  id: number | string;
  title: string;
  tag: string;
  created_at?: string | null;
};

type CategoryKey = 'all' | 'digital' | 'distributed' | 'web';

const labels: Record<Lang, Record<CategoryKey, string>> = {
  en: {
    all: 'All',
    digital: 'Digital Logic',
    distributed: 'Distributed Systems',
    web: 'Web',
  },
  zh: {
    all: '全部',
    digital: '數位邏輯',
    distributed: '分散式系統',
    web: 'Web',
  },
};

const emptyText: Record<Lang, string> = {
  en: 'No notes in this category yet.',
  zh: '這個分類目前還沒有筆記。',
};

function matchesCategory(note: LocalizedNote, category: CategoryKey) {
  if (category === 'all') return true;

  const tag = note.tag.toLowerCase();
  if (category === 'digital') return tag.includes('digital') || note.tag.includes('數位');
  if (category === 'distributed') return tag.includes('distributed') || note.tag.includes('分散');
  return tag.includes('web');
}

export default function NotesFilter({ notes, lang }: { notes: LocalizedNote[]; lang: Lang }) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const filteredNotes = useMemo(
    () => notes.filter((note) => matchesCategory(note, activeCategory)),
    [activeCategory, notes]
  );

  return (
    <div className="notes-filter">
      <div className="filter-tabs" aria-label={lang === 'zh' ? '筆記分類' : 'Note categories'}>
        {(Object.keys(labels[lang]) as CategoryKey[]).map((category) => (
          <button
            className={activeCategory === category ? 'active' : ''}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {labels[lang][category]}
          </button>
        ))}
      </div>

      {filteredNotes.length === 0 ? (
        <p className="minimal-empty">{emptyText[lang]}</p>
      ) : (
        <div className="minimal-list">
          {filteredNotes.map((note) => (
            <Link href={detailHref(`/notes/${note.id}`, lang)} className="minimal-row" key={note.id}>
              <time>{formatDate(note.created_at, lang)}</time>
              <h3>{note.title}</h3>
              <span>{note.tag}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

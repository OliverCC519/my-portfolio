'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { saveNote, saveProject, saveResearch } from '../actions';
import { localizeNote, localizeProject, localizeResearch } from '@/src/lib/i18n';
import type { ActionResult, Lang, Note, Project, ResearchItem } from '@/src/lib/types';

type Kind = 'project' | 'note' | 'research';
type Status = { success: boolean; message: string };

type Props = {
  projects: Project[];
  notes: Note[];
  researchItems: ResearchItem[];
  lang: Lang;
};

const copy = {
  en: {
    password: 'Admin password',
    project: 'Project',
    note: 'Note',
    research: 'Research',
    newProject: 'New project',
    newNote: 'New note',
    newResearch: 'New research',
    save: 'Save changes',
    saving: 'Saving...',
    saved: 'Saved.',
    failed: 'Save failed.',
    existing: 'Existing content',
    english: 'English',
    chinese: 'Chinese',
    title: 'Title',
    subtitle: 'Subtitle',
    category: 'Category',
    tag: 'Tag',
    field: 'Field',
    summary: 'Summary',
    status: 'Status',
    imageUrl: 'Image URL',
    content: 'Content',
  },
  zh: {
    password: '後台密碼',
    project: '專案',
    note: '筆記',
    research: '研究',
    newProject: '新增專案',
    newNote: '新增筆記',
    newResearch: '新增研究',
    save: '儲存變更',
    saving: '儲存中...',
    saved: '已儲存。',
    failed: '儲存失敗。',
    existing: '現有內容',
    english: '英文',
    chinese: '中文',
    title: '標題',
    subtitle: '副標題',
    category: '分類',
    tag: '標籤',
    field: '領域',
    summary: '摘要',
    status: '狀態',
    imageUrl: '圖片 URL',
    content: '內容',
  },
} satisfies Record<Lang, Record<string, string>>;

function text(value: string | null | undefined, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function projectDefaults(project?: Project) {
  return {
    id: text(project?.id?.toString()),
    title_en: text(project?.title_en, project?.title),
    title_zh: text(project?.title_zh, project?.title),
    subtitle_en: text(project?.subtitle_en, project?.subtitle),
    subtitle_zh: text(project?.subtitle_zh, project?.subtitle),
    category_en: text(project?.category_en, project?.category),
    category_zh: text(project?.category_zh, project?.category),
    content_en: text(project?.content_en, project?.content),
    content_zh: text(project?.content_zh, project?.content),
    image_url: text(project?.image_url),
  };
}

function noteDefaults(note?: Note) {
  return {
    id: text(note?.id?.toString()),
    title_en: text(note?.title_en, note?.title),
    title_zh: text(note?.title_zh, note?.title),
    tag_en: text(note?.tag_en, note?.tag),
    tag_zh: text(note?.tag_zh, note?.tag),
    content_en: text(note?.content_en, note?.content),
    content_zh: text(note?.content_zh, note?.content),
  };
}

function researchDefaults(item?: ResearchItem) {
  return {
    id: text(item?.id?.toString()),
    title_en: text(item?.title_en, item?.title),
    title_zh: text(item?.title_zh, item?.title),
    field_en: text(item?.field_en, item?.field),
    field_zh: text(item?.field_zh, item?.field),
    summary_en: text(item?.summary_en, item?.summary),
    summary_zh: text(item?.summary_zh, item?.summary),
    content_en: text(item?.content_en, item?.content),
    content_zh: text(item?.content_zh, item?.content),
    status_en: text(item?.status_en, item?.status || 'active'),
    status_zh: text(item?.status_zh, item?.status || '進行中'),
    image_url: text(item?.image_url),
  };
}

export function AdminEditor({ projects, notes, researchItems, lang }: Props) {
  const router = useRouter();
  const t = copy[lang];
  const [kind, setKind] = useState<Kind>('research');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<Status>({ success: false, message: '' });
  const [project, setProject] = useState(projectDefaults());
  const [note, setNote] = useState(noteDefaults());
  const [research, setResearch] = useState(researchDefaults());

  const list = useMemo(() => {
    if (kind === 'project') {
      return projects.map((item) => ({
        id: item.id.toString(),
        title: localizeProject(item, lang).title,
        onSelect: () => setProject(projectDefaults(item)),
      }));
    }
    if (kind === 'note') {
      return notes.map((item) => ({
        id: item.id.toString(),
        title: localizeNote(item, lang).title,
        onSelect: () => setNote(noteDefaults(item)),
      }));
    }

    return researchItems.map((item) => ({
      id: item.id.toString(),
      title: localizeResearch(item, lang).title,
      onSelect: () => setResearch(researchDefaults(item)),
    }));
  }, [kind, lang, notes, projects, researchItems]);

  async function submit(formData: FormData) {
    setStatus({ success: false, message: t.saving });

    const action: Promise<ActionResult> =
      kind === 'project'
        ? saveProject(formData, password)
        : kind === 'note'
          ? saveNote(formData, password)
          : saveResearch(formData, password);

    const result = await action;
    if (result.success) {
      setStatus({ success: true, message: t.saved });
      router.refresh();
    } else {
      setStatus({ success: false, message: result.error || t.failed });
    }
  }

  function resetCurrent() {
    if (kind === 'project') setProject(projectDefaults());
    if (kind === 'note') setNote(noteDefaults());
    if (kind === 'research') setResearch(researchDefaults());
  }

  return (
    <section className="admin-workspace">
      <aside className="admin-side">
        <label className="form-label" htmlFor="password">
          {t.password}
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="form-input"
          placeholder="ADMIN_PASSWORD"
        />

        {status.message && (
          <p className={status.success ? 'status-message success' : 'status-message'}>
            {status.message}
          </p>
        )}

        <div className="admin-tabs" aria-label="Content type">
          <button className={kind === 'research' ? 'active' : ''} onClick={() => setKind('research')}>
            {t.research}
          </button>
          <button className={kind === 'project' ? 'active' : ''} onClick={() => setKind('project')}>
            {t.project}
          </button>
          <button className={kind === 'note' ? 'active' : ''} onClick={() => setKind('note')}>
            {t.note}
          </button>
        </div>

        <button type="button" className="admin-new-button" onClick={resetCurrent}>
          {kind === 'project' ? t.newProject : kind === 'note' ? t.newNote : t.newResearch}
        </button>

        <div className="admin-records">
          <h2>{t.existing}</h2>
          {list.map((item) => (
            <button key={item.id} type="button" onClick={item.onSelect}>
              {item.title}
            </button>
          ))}
        </div>
      </aside>

      <form action={submit} className="admin-form large">
        {kind === 'project' && (
          <>
            <input type="hidden" name="id" value={project.id} />
            <BilingualInput label={t.title} name="title" values={project} onChange={setProject} t={t} />
            <BilingualInput label={t.subtitle} name="subtitle" values={project} onChange={setProject} t={t} />
            <BilingualInput label={t.category} name="category" values={project} onChange={setProject} t={t} />
            <label className="form-label" htmlFor="project-image-url">
              {t.imageUrl}
            </label>
            <input
              id="project-image-url"
              name="image_url"
              className="form-input"
              value={project.image_url}
              onChange={(event) => setProject({ ...project, image_url: event.target.value })}
            />
            <BilingualTextarea label={t.content} name="content" values={project} onChange={setProject} t={t} />
          </>
        )}

        {kind === 'note' && (
          <>
            <input type="hidden" name="id" value={note.id} />
            <BilingualInput label={t.title} name="title" values={note} onChange={setNote} t={t} />
            <BilingualInput label={t.tag} name="tag" values={note} onChange={setNote} t={t} />
            <BilingualTextarea label={t.content} name="content" values={note} onChange={setNote} t={t} />
          </>
        )}

        {kind === 'research' && (
          <>
            <input type="hidden" name="id" value={research.id} />
            <BilingualInput label={t.title} name="title" values={research} onChange={setResearch} t={t} />
            <BilingualInput label={t.field} name="field" values={research} onChange={setResearch} t={t} />
            <BilingualInput label={t.status} name="status" values={research} onChange={setResearch} t={t} />
            <BilingualTextarea label={t.summary} name="summary" values={research} onChange={setResearch} t={t} />
            <label className="form-label" htmlFor="research-image-url">
              {t.imageUrl}
            </label>
            <input
              id="research-image-url"
              name="image_url"
              className="form-input"
              value={research.image_url}
              onChange={(event) => setResearch({ ...research, image_url: event.target.value })}
            />
            <BilingualTextarea label={t.content} name="content" values={research} onChange={setResearch} t={t} />
          </>
        )}

        <button type="submit" className="btn-primary">
          {t.save}
        </button>
      </form>
    </section>
  );
}

function BilingualInput<T extends Record<string, string>>({
  label,
  name,
  values,
  onChange,
  t,
}: {
  label: string;
  name: string;
  values: T;
  onChange: (value: T) => void;
  t: Record<string, string>;
}) {
  return (
    <div className="bilingual-fields">
      <label className="form-label">{label}</label>
      <input
        required
        name={`${name}_en`}
        className="form-input"
        placeholder={t.english}
        value={values[`${name}_en`]}
        onChange={(event) => onChange({ ...values, [`${name}_en`]: event.target.value })}
      />
      <input
        required
        name={`${name}_zh`}
        className="form-input"
        placeholder={t.chinese}
        value={values[`${name}_zh`]}
        onChange={(event) => onChange({ ...values, [`${name}_zh`]: event.target.value })}
      />
    </div>
  );
}

function BilingualTextarea<T extends Record<string, string>>({
  label,
  name,
  values,
  onChange,
  t,
}: {
  label: string;
  name: string;
  values: T;
  onChange: (value: T) => void;
  t: Record<string, string>;
}) {
  return (
    <div className="bilingual-fields">
      <label className="form-label">{label}</label>
      <textarea
        required
        name={`${name}_en`}
        className="form-input"
        rows={6}
        placeholder={t.english}
        value={values[`${name}_en`]}
        onChange={(event) => onChange({ ...values, [`${name}_en`]: event.target.value })}
      />
      <textarea
        required
        name={`${name}_zh`}
        className="form-input"
        rows={6}
        placeholder={t.chinese}
        value={values[`${name}_zh`]}
        onChange={(event) => onChange({ ...values, [`${name}_zh`]: event.target.value })}
      />
    </div>
  );
}

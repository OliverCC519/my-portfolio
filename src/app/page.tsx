import Image from 'next/image';
import Link from 'next/link';
import NotesFilter from './NotesFilter';
import { getNotes, getProjects, getResearchItems } from '@/src/lib/data';
import {
  detailHref,
  formatDate,
  langHref,
  localizeNote,
  localizeProject,
  localizeResearch,
  normalizeLang,
} from '@/src/lib/i18n';
import type { Lang, Note, Project, ResearchItem } from '@/src/lib/types';

export const revalidate = 0;

const email = 'oliver0909072385@gmail.com';

type HomeCopy = Record<string, string | string[]>;

const copy = {
  en: {
    about: 'About',
    research: 'Research',
    projects: 'Projects',
    notes: 'Notes',
    contact: 'Contact',
    admin: 'Admin',
    hello: "Hello, I'm Oliver Chen.",
    intro: "I'm Ching-Chi Chen, an undergraduate student at National Changhua University of Education.",
    detail:
      'I use this portfolio to organize projects, research directions, and learning notes from engineering practice.',
    photo: 'Photo',
    contactMe: 'Contact Me',
    viewMore: 'View More',
    learningTitle: 'Current learning',
    learningItems: ['Web development', 'System design', 'Liquid-cooling control', 'Digital logic'],
    researchTitle: 'Current Research',
    projectsTitle: 'Projects',
    notesTitle: 'Notes',
    contactTitle: 'Contact',
    contactText: 'For project discussion, portfolio feedback, or research exchange, reach me by email.',
    emailAction: 'Email',
    emptyResearch: 'Research projects will appear here.',
    emptyProjects: 'Projects will appear here.',
    emptyNotes: 'Notes will appear here.',
    readMore: 'Read more',
    updated: 'Updated',
    footer: 'Oliver Chen © 2026. Student portfolio.',
  },
  zh: {
    about: '關於我',
    research: '研究',
    projects: '專案',
    notes: '筆記',
    contact: '聯絡',
    admin: '後台',
    hello: "Hello, I'm Oliver Chen.",
    intro: '我是陳慶錡，目前就讀於國立彰化師範大學。',
    detail: '這個網站整理我的專案、研究方向與學習筆記，記錄從課程到實作的累積。',
    photo: '照片',
    contactMe: '聯絡我',
    viewMore: '查看更多',
    learningTitle: '目前學習方向',
    learningItems: ['Web 開發', '系統設計', '液冷控制', '數位邏輯'],
    researchTitle: '目前研究',
    projectsTitle: '專案',
    notesTitle: '筆記',
    contactTitle: '聯絡',
    contactText: '若想交流專案、作品集回饋或研究方向，可以透過 Email 聯絡我。',
    emailAction: 'Email',
    emptyResearch: '研究專案會顯示在這裡。',
    emptyProjects: '專案會顯示在這裡。',
    emptyNotes: '筆記會顯示在這裡。',
    readMore: '閱讀更多',
    updated: '更新',
    footer: 'Oliver Chen © 2026. 學生作品集。',
  },
} satisfies Record<Lang, HomeCopy>;

function Nav({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <nav className="home-nav">
      <Link href={langHref(lang)} className="home-brand">
        Oliver Chen
      </Link>

      <div className="home-nav-links">
        <a href={langHref(lang, '#about')}>{t.about}</a>
        <a href={langHref(lang, '#research')}>{t.research}</a>
        <a href={langHref(lang, '#projects')}>{t.projects}</a>
        <a href={langHref(lang, '#notes')}>{t.notes}</a>
        <a href={langHref(lang, '#contact')}>{t.contact}</a>
      </div>

      <div className="home-actions">
        <Link className={lang === 'en' ? 'lang-link active' : 'lang-link'} href={langHref('en')}>
          EN
        </Link>
        <Link className={lang === 'zh' ? 'lang-link active' : 'lang-link'} href={langHref('zh')}>
          中文
        </Link>
        <Link className="admin-link-block" href={`/admin?lang=${lang}`}>
          {t.admin}
        </Link>
      </div>
    </nav>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <section id="about" className="home-hero">
      <div className="portrait-frame">
        <Image
          src="/images/oliver-chen.jpg"
          alt={t.photo}
          width={3888}
          height={5184}
          priority
        />
      </div>

      <div className="hero-copy">
        <p className="section-kicker">{t.about}</p>
        <h1>{t.hello}</h1>
        <p className="hero-lead">{t.intro}</p>
        <p>{t.detail}</p>
        <div className="learning-panel" aria-label={t.learningTitle}>
          <span>{t.learningTitle}</span>
          <div>
            {t.learningItems.map((item) => (
              <strong key={item}>{item}</strong>
            ))}
          </div>
        </div>
        <div className="hero-buttons">
          <a className="home-button" href={langHref(lang, '#contact')}>
            {t.contactMe}
          </a>
          <a className="home-button ghost" href={langHref(lang, '#research')}>
            {t.viewMore}
          </a>
        </div>
      </div>
    </section>
  );
}

function Research({ researchItems, lang }: { researchItems: ResearchItem[]; lang: Lang }) {
  const t = copy[lang];

  return (
    <section id="research" className="home-section">
      <div className="section-heading">
        <p className="section-kicker">{t.research}</p>
        <h2>{t.researchTitle}</h2>
      </div>

      {researchItems.length === 0 ? (
        <p className="minimal-empty">{t.emptyResearch}</p>
      ) : (
        <div className="minimal-grid">
          {researchItems.map((rawItem) => {
            const item = localizeResearch(rawItem, lang);

            return (
              <Link
                className="minimal-card research-card"
                href={detailHref(`/research/${item.id}`, lang)}
                key={item.id}
              >
                <span>{item.field}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="card-footer">
                  <strong>{t.readMore}</strong>
                  <time>
                    {t.updated} {formatDate(item.updated_at || item.created_at, lang)}
                  </time>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}

function Projects({ projects, lang }: { projects: Project[]; lang: Lang }) {
  const t = copy[lang];

  return (
    <section id="projects" className="home-section">
      <div className="section-heading">
        <p className="section-kicker">{t.projects}</p>
        <h2>{t.projectsTitle}</h2>
      </div>

      {projects.length === 0 ? (
        <p className="minimal-empty">{t.emptyProjects}</p>
      ) : (
        <div className="minimal-grid two">
          {projects.map((rawProject) => {
            const project = localizeProject(rawProject, lang);

            return (
              <Link
                className="minimal-card project"
                href={detailHref(`/projects/${project.id}`, lang)}
                key={project.id}
              >
                <div className="project-media">
                  {project.image_url ? (
                    <Image
                      src={project.image_url}
                      alt={project.title}
                      width={1200}
                      height={675}
                      unoptimized
                    />
                  ) : (
                    <div className="media-fallback">
                      <span>{project.category}</span>
                    </div>
                  )}
                </div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <strong>{t.readMore}</strong>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}

function Notes({ notes, lang }: { notes: Note[]; lang: Lang }) {
  const t = copy[lang];
  const localizedNotes = notes.map((note) => localizeNote(note, lang));

  return (
    <section id="notes" className="home-section">
      <div className="section-heading">
        <p className="section-kicker">{t.notes}</p>
        <h2>{t.notesTitle}</h2>
      </div>

      {notes.length === 0 ? (
        <p className="minimal-empty">{t.emptyNotes}</p>
      ) : (
        <NotesFilter notes={localizedNotes} lang={lang} />
      )}
    </section>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <>
      <section id="contact" className="home-contact">
        <div>
          <p className="section-kicker">{t.contact}</p>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
        </div>
        <div className="contact-actions">
          <a className="email-action" href={`mailto:${email}`}>
            <strong>{t.emailAction}</strong>
            <span>{email}</span>
          </a>
          <a href="https://github.com/OliverCC519" rel="noreferrer" target="_blank">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/%E6%85%B6%E9%8C%A1-%E9%99%B3-65b171370"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className="home-footer">
        <p>{t.footer}</p>
      </footer>
    </>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const lang = normalizeLang(params.lang);
  const [projects, notes, researchItems] = await Promise.all([
    getProjects(),
    getNotes(),
    getResearchItems(),
  ]);

  return (
    <main className="home-page">
      <Nav lang={lang} />
      <Hero lang={lang} />
      <Research researchItems={researchItems} lang={lang} />
      <Projects projects={projects} lang={lang} />
      <Notes notes={notes} lang={lang} />
      <Contact lang={lang} />
    </main>
  );
}

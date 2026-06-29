alter table public.projects
  add column if not exists title_en text,
  add column if not exists title_zh text,
  add column if not exists subtitle_en text,
  add column if not exists subtitle_zh text,
  add column if not exists category_en text,
  add column if not exists category_zh text,
  add column if not exists content_en text,
  add column if not exists content_zh text;

alter table public.notes
  add column if not exists title_en text,
  add column if not exists title_zh text,
  add column if not exists tag_en text,
  add column if not exists tag_zh text,
  add column if not exists content_en text,
  add column if not exists content_zh text;

alter table public.research_items
  add column if not exists title_en text,
  add column if not exists title_zh text,
  add column if not exists field_en text,
  add column if not exists field_zh text,
  add column if not exists summary_en text,
  add column if not exists summary_zh text,
  add column if not exists content_en text,
  add column if not exists content_zh text,
  add column if not exists status_en text,
  add column if not exists status_zh text;

update public.projects
set
  title_en = coalesce(title_en, title),
  title_zh = coalesce(title_zh, title),
  subtitle_en = coalesce(
    subtitle_en,
    case subtitle
      when 'AI 伺服器機台液冷效能優化與流量動態控制研究。'
        then 'A liquid-cooling optimization and adaptive flow-control study for AI server systems.'
      when '基於雲端架構的數據流優化與自動化部署方案。'
        then 'A cloud architecture project for data-flow optimization and automated deployment.'
      else subtitle
    end
  ),
  subtitle_zh = coalesce(subtitle_zh, subtitle),
  category_en = coalesce(category_en, category),
  category_zh = coalesce(category_zh, category),
  content_en = coalesce(
    content_en,
    case content
      when '詳細研究內容...'
        then 'Detailed research notes and implementation context will be edited from the admin console.'
      when '詳細專案內容...'
        then 'Detailed project notes and implementation context will be edited from the admin console.'
      else content
    end
  ),
  content_zh = coalesce(content_zh, content);

update public.notes
set
  title_en = coalesce(title_en, title),
  title_zh = coalesce(title_zh, title),
  tag_en = coalesce(tag_en, tag),
  tag_zh = coalesce(tag_zh, tag),
  content_en = coalesce(
    content_en,
    case content
      when '卡諾圖與最簡積之和優化筆記，先使用...'
        then 'Notes on Karnaugh maps and sum-of-products logic optimization.'
      when '分布式系統共識演算法筆記...'
        then 'Notes on consensus algorithms in distributed systems.'
      else content
    end
  ),
  content_zh = coalesce(content_zh, content);

update public.research_items
set
  title_en = coalesce(title_en, title),
  title_zh = coalesce(title_zh, title),
  field_en = coalesce(field_en, field),
  field_zh = coalesce(field_zh, field),
  summary_en = coalesce(summary_en, summary),
  summary_zh = coalesce(summary_zh, summary),
  content_en = coalesce(content_en, content),
  content_zh = coalesce(content_zh, content),
  status_en = coalesce(status_en, status),
  status_zh = coalesce(status_zh, status);

alter table public.projects enable row level security;
alter table public.notes enable row level security;
alter table public.research_items enable row level security;

grant select on table public.projects to anon, authenticated;
grant select on table public.notes to anon, authenticated;
grant select on table public.research_items to anon, authenticated;
grant insert, update on table public.projects to service_role;
grant insert, update on table public.notes to service_role;
grant insert, update on table public.research_items to service_role;
grant usage, select on all sequences in schema public to service_role;

drop policy if exists "Allow public read projects" on public.projects;
create policy "Allow public read projects"
on public.projects for select
to anon, authenticated
using (true);

drop policy if exists "Allow public read notes" on public.notes;
create policy "Allow public read notes"
on public.notes for select
to anon, authenticated
using (true);

drop policy if exists "Allow public read research" on public.research_items;
create policy "Allow public read research"
on public.research_items for select
to anon, authenticated
using (true);

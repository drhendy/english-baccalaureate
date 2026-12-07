-- منصة الإنجليزي — بكالوريا ثانية ثانوي — ترحيل Supabase
-- التشغيل: في Supabase Dashboard افتح SQL Editor والصق هذا الملف كاملاً ثم شغّله.
-- ثم في Vercel اضبط متغيرات البيئة:
--   NEXT_PUBLIC_SUPABASE_URL
--   NEXT_PUBLIC_SUPABASE_ANON_KEY
-- بعدها فعّل المصادقة بالبريد: Authentication ← Providers ← Email.
-- تأكيد البريد «Confirm email» يجب أن يكون مفعّلًا حتى يرسل Supabase بريد
-- تأكيد لحساب المعلم عند أول دخول (حساب المعلم تنشئه الإدارة من /admin،
-- ورابط التأكيد يعود إلى /activate) — والطالب يدخل فورًا محليًا حتى مع تفعيله
-- (جلسة محلية فورية)، فلا يتعطل دخوله.
-- (في بداية براند في 2 ديسمبر 2026 أُلغي التأكيد مؤقتًا لأن بريد Supabase وصل
-- للحد المسموح في الساعة؛ هنا لا حاجة للإلغاء ما دام الطالب يدخل فورًا محليًا.)

-- ===================== profiles =====================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  display_name text not null default '',
  phone text not null default '',
  role text not null default 'student' check (role in ('student','teacher','admin')),
  -- تخصيص المعلم بالمقرر والترم: قائمة JSON بعناصر { courseId, term }،
  -- مثل [{"courseId":"english-2nd-baccalaureate","term":1}] — فارغة = التخصيص الافتراضي (الإنجليزية + الترم الأول).
  assignments jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
-- للمشاريع المنشأة قبل هذا العمود (إعادة تشغيل آمنة):
alter table public.profiles add column if not exists assignments jsonb not null default '[]'::jsonb;
alter table public.profiles enable row level security;
drop policy if exists "Profiles public read" on public.profiles;
create policy "Profiles public read" on public.profiles for select using (true);
drop policy if exists "Profiles own write" on public.profiles;
create policy "Profiles own write" on public.profiles
  for all to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- ===================== admins =====================
-- الإدارة للمشرف فقط (بريد الدكتور).
create table if not exists public.admins (email text primary key);
insert into public.admins (email) values ('drhendy1@gmail.com')
  on conflict (email) do nothing;
alter table public.admins enable row level security;
drop policy if exists "Admins read for authenticated" on public.admins;
create policy "Admins read for authenticated" on public.admins
  for select to authenticated using (true);

-- ===================== courses / units / lessons =====================
-- بنية مرنة: مقررات ووحدات ودروس — تستقبل مقررات أخرى بعد الإنجليزي.
create table if not exists public.courses (
  id text primary key,
  title text not null,
  grade text not null default '',
  description text not null default '',
  status text not null default 'active',
  created_at timestamptz not null default now()
);
create table if not exists public.units (
  id text primary key,
  course_id text not null references public.courses (id) on delete cascade,
  title_en text not null,
  title_ar text not null,
  concept text not null default '',
  sort int not null default 0
);
create table if not exists public.lessons (
  id text primary key,
  unit_id text not null references public.units (id) on delete cascade,
  title_en text not null,
  title_ar text not null,
  video_url text,
  video_minutes text not null default '5–10 دقائق',
  summary text not null default '',
  sort int not null default 0
);
alter table public.courses enable row level security;
alter table public.units enable row level security;
alter table public.lessons enable row level security;
drop policy if exists "Courses public read" on public.courses;
create policy "Courses public read" on public.courses for select using (true);
drop policy if exists "Units public read" on public.units;
create policy "Units public read" on public.units for select using (true);
drop policy if exists "Lessons public read" on public.lessons;
create policy "Lessons public read" on public.lessons for select using (true);

insert into public.courses (id, title, grade, description, status) values
  ('english-2nd-baccalaureate', 'اللغة الإنجليزية — ثانية ثانوي بكالوريا', 'الصف الثاني الثانوي — نظام البكالوريا', 'مقرر اللغة الإنجليزية لطلاب ثانية ثانوي بكالوريا — الوحدة الأولى كنموذج.', 'active')
  on conflict (id) do nothing;
insert into public.units (id, course_id, title_en, title_ar, concept, sort) values
  ('unit-1', 'english-2nd-baccalaureate', 'Living Well in a Complex World', 'العيش بصحة في عالم معقّد', 'Concept 1: Well-being', 1)
  on conflict (id) do nothing;
insert into public.lessons (id, unit_id, title_en, title_ar, sort) values
  ('lesson-1', 'unit-1', 'Social Media and Self-Image', 'السوشيال ميديا والصورة الذاتية', 1),
  ('lesson-2', 'unit-1', 'Exploring Modern Lifestyles', 'أنماط الحياة الحديثة', 2),
  ('lesson-3', 'unit-1', 'Whose Responsibility Is It?', 'مسؤولية مَن؟ — الصحة مسؤولية الفرد أم المجتمع؟', 3),
  ('lesson-4', 'unit-1', 'Understanding Mental Health', 'فهم الصحة النفسية', 4)
  on conflict (id) do nothing;

-- ===================== enrollments / access codes / payments =====================
-- الأسعار: الحصة 150، الوحدة 500، الترم 2000، المراجعة النهائية 100 مع الحصة و0 مع الوحدة/الترم.
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  user_email text not null,
  scope text not null check (scope in ('lesson','unit','term','revision')),
  lesson_id text,
  unit_id text,
  price int not null,
  code text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.access_codes (
  code text primary key,
  owner_email text not null,
  scope text not null,
  device_id text,
  device_type text,
  created_at timestamptz not null default now()
);
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_email text not null,
  scope text not null,
  amount int not null,
  method text not null,
  status text not null default 'demo' check (status in ('demo','paid')),
  code text not null,
  created_at timestamptz not null default now()
);
alter table public.enrollments enable row level security;
alter table public.access_codes enable row level security;
alter table public.payments enable row level security;
drop policy if exists "Enrollments own read" on public.enrollments;
create policy "Enrollments own read" on public.enrollments
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Codes own read" on public.access_codes;
create policy "Codes own read" on public.access_codes
  for select to authenticated using (owner_email = (auth.jwt() ->> 'email'));

-- ===================== quiz results / progress =====================
create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_email text not null,
  quiz_id text not null,
  correct int not null,
  total int not null,
  percent int not null,
  created_at timestamptz not null default now()
);
create table if not exists public.lesson_progress (
  user_email text not null,
  lesson_id text not null,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_email, lesson_id)
);
alter table public.quiz_results enable row level security;
alter table public.lesson_progress enable row level security;

-- ===================== teacher reviews =====================
-- زر مراجعة المعلم لما يقدمه المساعد من محتوى.
create table if not exists public.teacher_reviews (
  id uuid primary key default gen_random_uuid(),
  item_id text not null,
  item_title text not null,
  status text not null default 'pending' check (status in ('pending','approved','changes')),
  note text not null default '',
  by_email text not null,
  created_at timestamptz not null default now()
);
alter table public.teacher_reviews enable row level security;

-- ===================== custom lessons (دروس يضيفها المعلم) =====================
-- دور teacher مسموح أصلًا في profiles: check (role in ('student','teacher','admin')).
-- الدروس الجديدة للمعلم تُحفظ هنا (لا في جدول lessons الثابت الموثق من الكتب).
create table if not exists public.custom_lessons (
  id text primary key,
  unit_id text not null,
  title_en text not null,
  title_ar text not null,
  summary text not null default '',
  video_url text not null default '',
  video_minutes text not null default '5–10 دقائق',
  created_by text not null,
  created_at timestamptz not null default now()
);
alter table public.custom_lessons enable row level security;
drop policy if exists "Custom lessons public read" on public.custom_lessons;
create policy "Custom lessons public read" on public.custom_lessons for select using (true);
drop policy if exists "Custom lessons teacher admin write" on public.custom_lessons;
create policy "Custom lessons teacher admin write" on public.custom_lessons
  for all to authenticated
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')));

-- ===================== storage (فيديوهات المعلم) =====================
-- أنشئ bucket باسم lesson-videos من: Storage ← Create bucket ← lesson-videos (public).
-- ثم ارفع فيديوهات الدروس إليه من لوحة المعلم بعد تفعيل Supabase.

-- ===================== إضافات الربط الفعلي (4 ديسمبر 2026) =====================
-- تُشغَّل مع الملف كاملًا أو وحدها بعد التشغيل الأول — كلها if not exists
-- ولا تكسر أي جدول أو سياسة قائمة. بدونها ترفض Supabase الكتابة من المتصفح
-- (RLS مفعّل على الجداول بلا سياسات إدخال)، فيبقى التطبيق في الوضع المحلي.

-- مراجعة واحدة لكل عنصر محتوى (تُحدَّث بدل التكرار).
create unique index if not exists teacher_reviews_item_id_key
  on public.teacher_reviews (item_id);

-- ---- profiles: الإدارة تعدّل الأدوار ----
drop policy if exists "Profiles admin write" on public.profiles;
create policy "Profiles admin write" on public.profiles
  for update to authenticated
  using (exists (select 1 from public.admins where email = (auth.jwt() ->> 'email')))
  with check (exists (select 1 from public.admins where email = (auth.jwt() ->> 'email')));

-- ---- courses / units / lessons: كتابة للمعلم والإدارة فقط ----
drop policy if exists "Courses teacher admin write" on public.courses;
create policy "Courses teacher admin write" on public.courses
  for all to authenticated
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')));
drop policy if exists "Units teacher admin write" on public.units;
create policy "Units teacher admin write" on public.units
  for all to authenticated
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')));
drop policy if exists "Lessons teacher admin write" on public.lessons;
create policy "Lessons teacher admin write" on public.lessons
  for all to authenticated
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')));

-- ---- enrollments: إدخال لصاحب الاشتراك، وقراءة له وللمعلم والإدارة ----
drop policy if exists "Enrollments own read" on public.enrollments;
create policy "Enrollments own read" on public.enrollments
  for select to authenticated using (
    auth.uid() = user_id
    or user_email = (auth.jwt() ->> 'email')
    or exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin'))
  );
drop policy if exists "Enrollments own insert" on public.enrollments;
create policy "Enrollments own insert" on public.enrollments
  for insert to authenticated
  with check (auth.uid() = user_id or user_email = (auth.jwt() ->> 'email'));

-- ---- access codes: إدخال وتثبيت جهاز لصاحب الكود، وقراءة له وللمعلم والإدارة ----
drop policy if exists "Codes own read" on public.access_codes;
create policy "Codes own read" on public.access_codes
  for select to authenticated using (
    owner_email = (auth.jwt() ->> 'email')
    or exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin'))
  );
drop policy if exists "Codes own insert" on public.access_codes;
create policy "Codes own insert" on public.access_codes
  for insert to authenticated
  with check (owner_email = (auth.jwt() ->> 'email'));
drop policy if exists "Codes own update" on public.access_codes;
create policy "Codes own update" on public.access_codes
  for update to authenticated
  using (owner_email = (auth.jwt() ->> 'email'))
  with check (owner_email = (auth.jwt() ->> 'email'));

-- ---- payments: إدخال لصاحب الدفعة، وقراءة له وللمعلم والإدارة ----
drop policy if exists "Payments own read" on public.payments;
create policy "Payments own read" on public.payments
  for select to authenticated using (
    user_email = (auth.jwt() ->> 'email')
    or exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin'))
  );
drop policy if exists "Payments own insert" on public.payments;
create policy "Payments own insert" on public.payments
  for insert to authenticated
  with check (user_email = (auth.jwt() ->> 'email'));

-- ---- quiz results: إدخال لصاحب النتيجة، وقراءة له وللمعلم والإدارة ----
drop policy if exists "Quiz results own read" on public.quiz_results;
create policy "Quiz results own read" on public.quiz_results
  for select to authenticated using (
    user_email = (auth.jwt() ->> 'email')
    or exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin'))
  );
drop policy if exists "Quiz results own insert" on public.quiz_results;
create policy "Quiz results own insert" on public.quiz_results
  for insert to authenticated
  with check (user_email = (auth.jwt() ->> 'email'));

-- ---- lesson progress: إدخال/تحديث لصاحب التقدم، وقراءة له وللمعلم والإدارة ----
drop policy if exists "Lesson progress own read" on public.lesson_progress;
create policy "Lesson progress own read" on public.lesson_progress
  for select to authenticated using (
    user_email = (auth.jwt() ->> 'email')
    or exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin'))
  );
drop policy if exists "Lesson progress own write" on public.lesson_progress;
create policy "Lesson progress own write" on public.lesson_progress
  for all to authenticated
  using (user_email = (auth.jwt() ->> 'email'))
  with check (user_email = (auth.jwt() ->> 'email'));

-- ---- teacher reviews: قراءة للمسجَّلين، وكتابة للمعلم والإدارة فقط ----
drop policy if exists "Teacher reviews read" on public.teacher_reviews;
create policy "Teacher reviews read" on public.teacher_reviews
  for select to authenticated using (true);
drop policy if exists "Teacher reviews teacher admin write" on public.teacher_reviews;
create policy "Teacher reviews teacher admin write" on public.teacher_reviews
  for all to authenticated
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')));

-- ---- storage: إنشاء bucket lesson-videos (عام للقراءة) وسياساته ----
insert into storage.buckets (id, name, public)
  values ('lesson-videos', 'lesson-videos', true)
  on conflict (id) do nothing;

-- قراءة عامة للفيديوهات (روابط عامة تُعرض للطلاب).
drop policy if exists "lesson-videos public read" on storage.objects;
create policy "lesson-videos public read" on storage.objects
  for select using (bucket_id = 'lesson-videos');

-- رفع/تعديل/حذف للمعلم والإدارة فقط.
drop policy if exists "lesson-videos teacher admin write" on storage.objects;
create policy "lesson-videos teacher admin write" on storage.objects
  for all to authenticated
  using (
    bucket_id = 'lesson-videos'
    and exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin'))
  )
  with check (
    bucket_id = 'lesson-videos'
    and exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin'))
  );

-- ===================== إخفاء الإدارة للدروس والوحدات (7 ديسمبر 2026) =====================
-- قائمة عناصر أخفاها مدير النظام عن الطلاب (بلا حذف محتوى الكتب من الكود):
-- kind = 'lesson' | 'unit'، وitem_id هو معرّف الدرس (lesson-N) أو الوحدة (unit-N).
-- تُقرأ للجميع (ليحجبها المتصفح عن الطلاب)، والكتابة للمعلم والإدارة فقط.
create table if not exists public.hidden_items (
  kind text not null,
  item_id text not null,
  hidden_by text,
  created_at timestamptz not null default now(),
  primary key (kind, item_id)
);
alter table public.hidden_items enable row level security;
drop policy if exists "Hidden items public read" on public.hidden_items;
create policy "Hidden items public read" on public.hidden_items for select using (true);
drop policy if exists "Hidden items teacher admin write" on public.hidden_items;
create policy "Hidden items teacher admin write" on public.hidden_items
  for all to authenticated
  using (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role in ('teacher','admin')));

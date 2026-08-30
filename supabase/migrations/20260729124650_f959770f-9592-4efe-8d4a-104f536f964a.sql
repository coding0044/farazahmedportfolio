
-- ============ ROLES ============
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

CREATE POLICY "users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "admins read all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admins manage roles" ON public.user_roles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ TIMESTAMPS TRIGGER ============
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public
AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- ============ HERO (singleton) ============
CREATE TABLE public.hero (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'Faraz Ahmed',
  titles JSONB NOT NULL DEFAULT '["Frontend Developer","Full Stack Developer","React & Next.js Developer","Problem Solver"]'::jsonb,
  tagline TEXT,
  cta_primary_label TEXT DEFAULT 'View Projects',
  cta_primary_url TEXT DEFAULT '/projects',
  cta_secondary_label TEXT DEFAULT 'Hire Me',
  cta_secondary_url TEXT DEFAULT '/contact',
  resume_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  email TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.hero TO anon, authenticated;
GRANT ALL ON public.hero TO service_role;
ALTER TABLE public.hero ENABLE ROW LEVEL SECURITY;
CREATE POLICY "hero public read" ON public.hero FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "hero admin write" ON public.hero FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER hero_updated BEFORE UPDATE ON public.hero FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.hero (name, tagline, email, github_url, linkedin_url) VALUES ('Faraz Ahmed', 'Building fast, beautiful, futuristic web experiences.', 'faraz.maju@gmail.com', 'https://github.com/', 'https://linkedin.com/');

-- ============ ABOUT (singleton) ============
CREATE TABLE public.about (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  intro TEXT,
  journey TEXT,
  passion TEXT,
  vision TEXT,
  personal_story TEXT,
  location TEXT DEFAULT 'Karachi, Pakistan',
  avatar_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.about TO anon, authenticated;
GRANT ALL ON public.about TO service_role;
ALTER TABLE public.about ENABLE ROW LEVEL SECURITY;
CREATE POLICY "about public read" ON public.about FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "about admin write" ON public.about FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER about_updated BEFORE UPDATE ON public.about FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.about (intro, journey, passion, vision) VALUES (
  'I''m Faraz Ahmed — a Computer Science student and full-stack developer from Karachi, Pakistan.',
  'From my first HTML page to shipping full-stack React apps, I''ve been obsessed with the craft of building for the web.',
  'I love turning complex problems into simple, beautiful interfaces.',
  'To ship products people love and to keep learning at the edge of the web platform.'
);

-- ============ EDUCATION ============
CREATE TABLE public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  start_year TEXT,
  end_year TEXT,
  grade TEXT,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.education TO anon, authenticated;
GRANT ALL ON public.education TO service_role;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "edu public read" ON public.education FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "edu admin write" ON public.education FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER edu_updated BEFORE UPDATE ON public.education FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.education (degree, institution, start_year, end_year, description, sort_order) VALUES
('BS Computer Science', 'University', '2022', 'Present', 'Bachelor of Science in Computer Science.', 1),
('Intermediate (Pre-Engineering)', 'College', '2020', '2022', 'Intermediate in pre-engineering.', 2),
('Matriculation', 'School', '2018', '2020', 'Matriculation in computer science.', 3);

-- ============ RESUME ============
CREATE TABLE public.resume (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pdf_url TEXT,
  summary TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.resume TO anon, authenticated;
GRANT ALL ON public.resume TO service_role;
ALTER TABLE public.resume ENABLE ROW LEVEL SECURITY;
CREATE POLICY "resume public read" ON public.resume FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "resume admin write" ON public.resume FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER resume_updated BEFORE UPDATE ON public.resume FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.resume (summary) VALUES ('Frontend & Full-Stack developer specializing in React, Next.js, and TypeScript.');

-- ============ SKILLS ============
CREATE TABLE public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT,
  proficiency INT NOT NULL DEFAULT 80,
  experience_years NUMERIC DEFAULT 1,
  description TEXT,
  icon TEXT,
  color TEXT DEFAULT '#3b82f6',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.skills TO anon, authenticated;
GRANT ALL ON public.skills TO service_role;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "skills public read" ON public.skills FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "skills admin write" ON public.skills FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER skills_updated BEFORE UPDATE ON public.skills FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.skills (name, category, proficiency, sort_order) VALUES
('HTML5','Frontend',95,1),('CSS3','Frontend',92,2),('JavaScript','Language',94,3),('TypeScript','Language',90,4),
('React','Framework',93,5),('Next.js','Framework',88,6),('Tailwind CSS','Styling',95,7),('Bootstrap','Styling',80,8),
('Node.js','Backend',85,9),('Express.js','Backend',82,10),('MongoDB','Database',80,11),('MySQL','Database',78,12),
('Supabase','Backend',85,13),('Firebase','Backend',78,14),('Git','Tools',90,15),('GitHub','Tools',92,16),
('PHP','Language',72,17),('C++','Language',75,18),('Python','Language',78,19),('React Native','Framework',70,20),
('Redux','Framework',82,21),('REST API','Backend',88,22),('JWT','Backend',80,23),('Three.js','3D',72,24),
('GSAP','Animation',75,25),('Framer Motion','Animation',82,26);

-- ============ EXPERIENCE ============
CREATE TABLE public.experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company TEXT NOT NULL,
  position TEXT NOT NULL,
  logo_url TEXT,
  description TEXT,
  technologies JSONB DEFAULT '[]'::jsonb,
  start_date DATE,
  end_date DATE,
  currently_working BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.experience TO anon, authenticated;
GRANT ALL ON public.experience TO service_role;
ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
CREATE POLICY "exp public read" ON public.experience FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "exp admin write" ON public.experience FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER exp_updated BEFORE UPDATE ON public.experience FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.experience (company, position, description, technologies, start_date, currently_working, sort_order) VALUES
('Freelance','Full Stack Developer','Building modern web apps for global clients.','["React","Next.js","TypeScript","Supabase"]'::jsonb,'2023-01-01',true,1);

-- ============ PROJECTS ============
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  description TEXT,
  features JSONB DEFAULT '[]'::jsonb,
  cover_image TEXT,
  gallery JSONB DEFAULT '[]'::jsonb,
  tech_stack JSONB DEFAULT '[]'::jsonb,
  github_url TEXT,
  live_url TEXT,
  category TEXT DEFAULT 'Frontend',
  completed_at DATE,
  featured BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "projects public read" ON public.projects FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "projects admin read all" ON public.projects FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "projects admin write" ON public.projects FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER projects_updated BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.projects (title, slug, description, tech_stack, category, featured, sort_order) VALUES
('Portfolio Website','portfolio','My personal portfolio built with TanStack Start & Three.js.','["React","TypeScript","Three.js","Tailwind"]'::jsonb,'Full Stack',true,1),
('E-commerce Store','ecom','Modern storefront with Stripe checkout.','["Next.js","Stripe","Tailwind"]'::jsonb,'Full Stack',true,2),
('Task Manager','tasks','Kanban-style task manager with realtime.','["React","Supabase"]'::jsonb,'Frontend',false,3);

-- ============ SERVICES ============
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  features JSONB DEFAULT '[]'::jsonb,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.services TO anon, authenticated;
GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "services public read" ON public.services FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "services admin write" ON public.services FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER services_updated BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.services (title, description, icon, sort_order) VALUES
('Frontend Development','Pixel-perfect, blazing-fast React interfaces.','Code',1),
('Full Stack Development','End-to-end apps with modern stacks.','Layers',2),
('React Development','Complex React apps, hooks, state, performance.','Atom',3),
('Next.js Development','SEO-ready, SSR/SSG-powered production sites.','Rocket',4),
('UI/UX Design','Clean, modern interfaces designed to convert.','Palette',5),
('API Integration','REST & GraphQL integrations done right.','Plug',6),
('Website Optimization','Lighthouse 95+ tuning and Core Web Vitals.','Gauge',7),
('Performance Optimization','Bundle, image, and runtime perf work.','Zap',8);

-- ============ CERTIFICATIONS ============
CREATE TABLE public.certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  issuer TEXT,
  issued_date DATE,
  image_url TEXT,
  credential_url TEXT,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.certifications TO anon, authenticated;
GRANT ALL ON public.certifications TO service_role;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "certs public read" ON public.certifications FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "certs admin write" ON public.certifications FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER certs_updated BEFORE UPDATE ON public.certifications FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============ MESSAGES (contact form) ============
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.messages TO authenticated;
GRANT ALL ON public.messages TO service_role;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can submit" ON public.messages FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "admin read messages" ON public.messages FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin update messages" ON public.messages FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin delete messages" ON public.messages FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- ============ AI CHAT LOGS ============
CREATE TABLE public.ai_chat_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user','assistant','system')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.ai_chat_logs TO anon, authenticated;
GRANT SELECT, DELETE ON public.ai_chat_logs TO authenticated;
GRANT ALL ON public.ai_chat_logs TO service_role;
ALTER TABLE public.ai_chat_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can log chat" ON public.ai_chat_logs FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "admin read chat logs" ON public.ai_chat_logs FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin delete chat logs" ON public.ai_chat_logs FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- ============ MEDIA LIBRARY ============
CREATE TABLE public.media_library (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  path TEXT NOT NULL,
  mime_type TEXT,
  size_bytes BIGINT,
  category TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.media_library TO anon, authenticated;
GRANT INSERT, DELETE ON public.media_library TO authenticated;
GRANT ALL ON public.media_library TO service_role;
ALTER TABLE public.media_library ENABLE ROW LEVEL SECURITY;
CREATE POLICY "media public read" ON public.media_library FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "media admin write" ON public.media_library FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- ============ SEO ============
CREATE TABLE public.seo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page TEXT NOT NULL UNIQUE,
  title TEXT,
  description TEXT,
  og_image TEXT,
  keywords TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.seo TO anon, authenticated;
GRANT ALL ON public.seo TO service_role;
ALTER TABLE public.seo ENABLE ROW LEVEL SECURITY;
CREATE POLICY "seo public read" ON public.seo FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "seo admin write" ON public.seo FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER seo_updated BEFORE UPDATE ON public.seo FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.seo (page, title, description) VALUES
('home','Faraz Ahmed — Frontend & Full Stack Developer','Portfolio of Faraz Ahmed, React & Next.js developer based in Karachi.'),
('about','About — Faraz Ahmed','Learn about Faraz''s journey, education and vision.'),
('skills','Skills — Faraz Ahmed','Technologies and tools I work with.'),
('experience','Experience — Faraz Ahmed','Roles and projects I''ve delivered.'),
('projects','Projects — Faraz Ahmed','Selected projects from my portfolio.'),
('services','Services — Faraz Ahmed','What I can build for you.'),
('certifications','Certifications — Faraz Ahmed','Certifications and credentials.'),
('contact','Contact — Faraz Ahmed','Get in touch to start a project.');

-- ============ SETTINGS ============
CREATE TABLE public.settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_name TEXT DEFAULT 'Faraz Ahmed',
  logo_url TEXT,
  favicon_url TEXT,
  primary_color TEXT DEFAULT '#3b82f6',
  notification_email TEXT DEFAULT 'faraz.maju@gmail.com',
  google_analytics_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.settings TO anon, authenticated;
GRANT ALL ON public.settings TO service_role;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "settings public read" ON public.settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "settings admin write" ON public.settings FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER settings_updated BEFORE UPDATE ON public.settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.settings (site_name) VALUES ('Faraz Ahmed');

-- ============ ANALYTICS ============
CREATE TABLE public.analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event TEXT NOT NULL,
  path TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.analytics TO anon, authenticated;
GRANT SELECT, DELETE ON public.analytics TO authenticated;
GRANT ALL ON public.analytics TO service_role;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can log analytics" ON public.analytics FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "admin read analytics" ON public.analytics FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- ============ Auto-promote faraz.maju@gmail.com to admin on signup ============
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NEW.email = 'faraz.maju@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

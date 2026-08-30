ALTER TABLE public.settings
  ADD COLUMN IF NOT EXISTS footer_links jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS loader_style text NOT NULL DEFAULT 'orbit',
  ADD COLUMN IF NOT EXISTS loader_enabled boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS google_tag_manager_id text,
  ADD COLUMN IF NOT EXISTS facebook_pixel_id text,
  ADD COLUMN IF NOT EXISTS show_header_logo_icon boolean NOT NULL DEFAULT false;
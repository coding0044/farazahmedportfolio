import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  messagesQuery, chatLogsQuery, heroQuery, aboutQuery, resumeQuery, settingsQuery,
  educationQuery, skillsQuery, experienceQuery, projectsQuery, servicesQuery, certificationsQuery,
} from "@/lib/queries";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";
import { LogOut, LayoutDashboard, Home as HomeIcon, User, GraduationCap, FileText, Sparkles, Briefcase, Code2, Wrench, Award, Mail, Bot, Settings, Loader2, Trash2, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { ImageUpload } from "@/components/admin/ImageUpload";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Faraz Ahmed" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

type TabId =
  | "dashboard" | "hero" | "about" | "education" | "resume" | "skills"
  | "experience" | "projects" | "services" | "certifications" | "messages"
  | "chatlogs" | "settings";

const tabs: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "hero", label: "Hero", icon: HomeIcon },
  { id: "about", label: "About", icon: User },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: Code2 },
  { id: "services", label: "Services", icon: Wrench },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "messages", label: "Messages", icon: Mail },
  { id: "chatlogs", label: "AI Chat Logs", icon: Bot },
  { id: "settings", label: "Settings", icon: Settings },
];

function Admin() {
  const { user, isAdmin, loading } = useAuth();
  const [tab, setTab] = useState<TabId>("dashboard");

  if (loading) return <div className="min-h-screen grid place-items-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  if (!isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center p-6">
        <div className="glass rounded-2xl p-8 max-w-md text-center">
          <h1 className="text-xl font-display font-bold">Not authorized</h1>
          <p className="mt-2 text-sm text-muted-foreground">You're signed in as <strong>{user?.email}</strong> but you don't have admin access. Sign up with <code>faraz.maju@gmail.com</code> to receive admin role automatically.</p>
          <button onClick={() => supabase.auth.signOut()} className="mt-4 inline-flex items-center gap-2 rounded-lg glass px-4 py-2 text-sm">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr]">
      <aside className="glass-strong border-b md:border-b-0 md:border-r border-border p-4 flex flex-col md:min-h-screen">
        <div className="flex items-center gap-2 px-2 py-3 mb-4">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent" />
          <div>
            <div className="font-display font-bold text-sm">Faraz.dev</div>
            <div className="text-[10px] text-muted-foreground">Admin CMS</div>
          </div>
        </div>
        <nav className="flex-1 flex md:block gap-1 overflow-x-auto md:space-y-0.5 md:overflow-y-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "w-full shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
                tab === t.id ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </nav>
        <div className="pt-3 border-t border-border space-y-2">
          <a href="/" className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">
            <ExternalLink className="h-4 w-4" /> View site
          </a>
          <button onClick={() => supabase.auth.signOut()} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      <div className="p-4 sm:p-6 overflow-y-auto md:max-h-screen">
        <Panel tab={tab} />
      </div>
    </div>
  );
}

function Panel({ tab }: { tab: TabId }) {
  switch (tab) {
    case "dashboard": return <DashboardStats />;
    case "hero": return <SingletonEditor table="hero" queryOpt={heroQuery} title="Hero"
      fields={[
        { key: "name", label: "Name" },
        { key: "subtitle", label: "Subtitle" },
        { key: "tagline", label: "Tagline", textarea: true },
        { key: "description", label: "Description", textarea: true },
        { key: "cta_primary_label", label: "Primary button label" },
        { key: "cta_secondary_label", label: "Secondary button label" },
        { key: "hero_image_url", label: "Hero image", image: true },
        { key: "background_url", label: "Background image", image: true },
        { key: "resume_url", label: "Resume URL" },
        { key: "github_url", label: "GitHub URL" },
        { key: "linkedin_url", label: "LinkedIn URL" },
        { key: "email", label: "Email" },
        { key: "avatar_url", label: "Avatar", image: true },
      ]} />;
    case "about": return <SingletonEditor table="about" queryOpt={aboutQuery} title="About"
      fields={[
        { key: "intro", label: "Intro", textarea: true },
        { key: "journey", label: "Journey", textarea: true },
        { key: "passion", label: "Passion", textarea: true },
        { key: "vision", label: "Vision", textarea: true },
        { key: "experience_summary", label: "Experience", textarea: true },
        { key: "skills_summary", label: "Skills Summary", textarea: true },
        { key: "personal_story", label: "Personal Story", textarea: true },
        { key: "stats", label: 'Statistics JSON — [{"label":"Projects","value":"20+"}]', textarea: true, json: true },
        { key: "timeline", label: 'Timeline JSON — [{"year":"2023","title":"...","description":"..."}]', textarea: true, json: true },
        { key: "location", label: "Location" },
        { key: "avatar_url", label: "Avatar", image: true },
      ]} />;
    case "resume": return <SingletonEditor table="resume" queryOpt={resumeQuery} title="Resume"
      fields={[
        { key: "pdf_url", label: "PDF URL" },
        { key: "summary", label: "Summary", textarea: true },
      ]} />;
    case "settings": return <SingletonEditor table="settings" queryOpt={settingsQuery} title="Website Settings"
      fields={[
        { key: "site_name", label: "Site name" },
        { key: "logo_url", label: "Logo (shown in header & footer)", image: true },
        { key: "favicon_url", label: "Favicon", image: true },
        { key: "show_header_logo_icon", label: "Show header logo icon (true/false)" },
        { key: "contact_email", label: "Contact email" },
        { key: "contact_phone", label: "Contact phone" },
        { key: "contact_address", label: "Contact address" },
        { key: "github_url", label: "GitHub URL" },
        { key: "linkedin_url", label: "LinkedIn URL" },
        { key: "twitter_url", label: "Twitter/X URL" },
        { key: "footer_text", label: "Footer text", textarea: true },
        { key: "footer_links", label: 'Footer links JSON — [{"label":"Projects","url":"/projects"}]', textarea: true, json: true },
        { key: "copyright", label: "Copyright text" },
        { key: "loader_enabled", label: "Show intro loader (true/false)" },
        { key: "loader_text", label: "Loader text" },
        { key: "loader_style", label: "Loader spinner (orbit / dots / bars / pulse)" },
        { key: "notification_email", label: "Notification email" },
        { key: "primary_color", label: "Primary color" },
        { key: "google_analytics_id", label: "Google Analytics ID (G-XXXXXXX)" },
        { key: "google_tag_manager_id", label: "Google Tag Manager ID (GTM-XXXXXX)" },
        { key: "facebook_pixel_id", label: "Facebook Pixel ID" },
      ]} />;

    case "education": return <CollectionEditor table="education" queryOpt={educationQuery} title="Education"
      fields={[
        { key: "degree", label: "Degree" }, { key: "institution", label: "Institution" },
        { key: "start_year", label: "Start" }, { key: "end_year", label: "End" },
        { key: "grade", label: "Grade" }, { key: "description", label: "Description", textarea: true },
        { key: "sort_order", label: "Order", type: "number" },
      ]} />;
    case "skills": return <CollectionEditor table="skills" queryOpt={skillsQuery} title="Skills"
      fields={[
        { key: "name", label: "Name" }, { key: "category", label: "Category" },
        { key: "icon", label: "Icon (e.g. SiReact, SiNextdotjs, or a Lucide name)" },
        { key: "proficiency", label: "Proficiency %", type: "number" },
        { key: "visible", label: "Visible (true/false)" },
        { key: "description", label: "Description", textarea: true },
        { key: "color", label: "Color" }, { key: "sort_order", label: "Order", type: "number" },
      ]} />;
    case "experience": return <CollectionEditor table="experience" queryOpt={experienceQuery} title="Experience"
      fields={[
        { key: "company", label: "Company" }, { key: "position", label: "Position" },
        { key: "logo_url", label: "Company logo", image: true },
        { key: "description", label: "Description", textarea: true },
        { key: "start_date", label: "Start date (YYYY-MM-DD)" },
        { key: "end_date", label: "End date (YYYY-MM-DD)" },
        { key: "currently_working", label: "Currently working (true/false)" },
        { key: "sort_order", label: "Order", type: "number" },
      ]} />;
    case "projects": return <CollectionEditor table="projects" queryOpt={projectsQuery} title="Projects"
      fields={[
        { key: "title", label: "Title" }, { key: "slug", label: "Slug" },
        { key: "description", label: "Description", textarea: true },
        { key: "cover_image", label: "Cover image", image: true },
        { key: "github_url", label: "GitHub URL" }, { key: "live_url", label: "Live URL" },
        { key: "tech_stack", label: 'Tech stack JSON — ["React","Node.js"]', json: true },
        { key: "category", label: "Category" }, { key: "status", label: "Status (Completed / In Progress)" },
        { key: "featured", label: "Featured (true/false)" },
        { key: "published", label: "Published (true/false)" },
        { key: "sort_order", label: "Order", type: "number" },
      ]} />;
    case "services": return <CollectionEditor table="services" queryOpt={servicesQuery} title="Services"
      fields={[
        { key: "title", label: "Title" }, { key: "description", label: "Description", textarea: true },
        { key: "icon", label: "Icon (lucide name)" },
        { key: "visible", label: "Visible (true/false)" },
        { key: "sort_order", label: "Order", type: "number" },
      ]} />;
    case "certifications": return <CollectionEditor table="certifications" queryOpt={certificationsQuery} title="Certifications"
      fields={[
        { key: "name", label: "Name" }, { key: "issuer", label: "Issuer" },
        { key: "issued_date", label: "Issued date (YYYY-MM-DD)" },
        { key: "image_url", label: "Certificate image", image: true }, { key: "credential_url", label: "Credential URL" },
        { key: "description", label: "Description", textarea: true },
        { key: "sort_order", label: "Order", type: "number" },
      ]} />;
    case "messages": return <ReadOnlyList table="messages" queryOpt={messagesQuery} title="Contact Messages"
      cols={["created_at", "name", "email", "subject", "message"]} />;
    case "chatlogs": return <ReadOnlyList table="ai_chat_logs" queryOpt={chatLogsQuery} title="AI Chat Logs"
      cols={["created_at", "session_id", "role", "content"]} />;
  }
}

function DashboardStats() {
  const stats = [
    { label: "Messages", q: messagesQuery },
    { label: "Chat logs", q: chatLogsQuery },
    { label: "Projects", q: projectsQuery },
    { label: "Skills", q: skillsQuery },
  ];
  return (
    <div>
      <h1 className="text-3xl font-display font-bold">Dashboard</h1>
      <p className="text-muted-foreground text-sm mt-1">Manage every piece of content on the site.</p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (<StatCard key={s.label} label={s.label} qOpt={s.q} />))}
      </div>
    </div>
  );
}
function StatCard({ label, qOpt }: { label: string; qOpt: any }) {
  const { data } = useQuery(qOpt);
  return (
    <div className="glass rounded-2xl p-5">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 text-3xl font-display font-bold text-gradient">{Array.isArray(data) ? data.length : 0}</div>
    </div>
  );
}

type Field = { key: string; label: string; textarea?: boolean; type?: string; json?: boolean; image?: boolean };

function errMessage(err: any) {
  if (typeof navigator !== "undefined" && !navigator.onLine) return "Network error. Please check your internet connection.";
  return err?.message || "Something went wrong. Please try again later.";
}

function toInput(v: any, f: Field) {
  if (v === null || v === undefined) return "";
  if (f.json || typeof v === "object") return JSON.stringify(v, null, 0);
  return String(v);
}
function fromInput(v: any, f: Field) {
  if (v === "" || v === null || v === undefined) return f.json ? [] : null;
  if (f.json && typeof v === "string") {
    try { return JSON.parse(v); } catch { throw new Error(`${f.label}: invalid JSON`); }
  }
  if (v === "true") return true;
  if (v === "false") return false;
  return v;
}

function SingletonEditor({ table, queryOpt, title, fields }: { table: string; queryOpt: any; title: string; fields: Field[] }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  type Row = any;

  const { data } = useQuery(queryOpt) as { data: any };
  const qc = useQueryClient();
  const [form, setForm] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);

  const current: Record<string, any> = { ...(data ?? {}), ...form };


  async function save() {
    if (!data?.id) return;
    setSaving(true);
    let payload: Record<string, any>;
    try {
      payload = Object.fromEntries(fields.map((f) => [f.key, fromInput(current[f.key], f)]));
    } catch (err: any) { setSaving(false); return toast.error(err.message); }
    const { error } = await supabase.from(table as never).update(payload as never).eq("id", data.id);
    setSaving(false);
    if (error) return toast.error(errMessage(error));
    toast.success("Changes saved successfully.");
    qc.invalidateQueries({ queryKey: [table] });
    setForm({});
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl sm:text-3xl font-display font-bold">{title}</h1>
      <div className="mt-6 space-y-4">
        {fields.map((f) => (
          <div key={f.key}>
            {f.image ? (
              <ImageUpload
                label={f.label}
                folder={table}
                value={toInput(current[f.key], f)}
                onChange={(url) => setForm({ ...form, [f.key]: url })}
              />
            ) : (
              <>
                <label className="text-sm font-medium">{f.label}</label>
                {f.textarea ? (
                  <textarea value={toInput(current[f.key], f)} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} rows={3}
                    className="mt-1 w-full rounded-lg bg-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                ) : (
                  <input value={toInput(current[f.key], f)} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="mt-1 w-full rounded-lg bg-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                )}
              </>
            )}
          </div>
        ))}
        <button disabled={saving} onClick={save}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">
          {saving && <Loader2 className="h-4 w-4 animate-spin" />} {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}


function CollectionEditor({ table, queryOpt, title, fields }: { table: string; queryOpt: any; title: string; fields: Field[] }) {
  const { data } = useQuery(queryOpt) as { data: any };
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Record<string, any> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const requiredKey = fields[0]?.key;

  async function upsert() {
    if (!editing) return;
    if (requiredKey && !String(editing[requiredKey] ?? "").trim()) {
      return toast.error(`${fields[0]!.label} is required.`);
    }
    const payload: Record<string, any> = {};
    try {
      for (const f of fields) payload[f.key] = fromInput(editing[f.key], f);
    } catch (err: any) { return toast.error(err.message); }
    setSaving(true);
    const isUpdate = Boolean(editing.id);
    const { error } = isUpdate
      ? await supabase.from(table as never).update(payload as never).eq("id", editing.id)
      : await supabase.from(table as never).insert(payload as never);
    setSaving(false);
    if (error) return toast.error(errMessage(error));
    toast.success(isUpdate ? "Record updated successfully." : "Record created successfully.");
    setEditing(null);
    qc.invalidateQueries({ queryKey: [table] });
  }
  async function del(id: string) {
    if (!confirm("Delete this record? This action cannot be undone.")) return;
    setDeletingId(id);
    const { error } = await supabase.from(table as never).delete().eq("id", id);
    setDeletingId(null);
    if (error) return toast.error(errMessage(error));
    toast.success("Record deleted successfully.");
    qc.invalidateQueries({ queryKey: [table] });
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-display font-bold">{title}</h1>
        <button onClick={() => setEditing({})} className="rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground">+ New</button>
      </div>

      <div className="mt-6 space-y-2">
        {(data ?? []).map((row: any) => (
          <div key={row.id} className="glass rounded-xl p-4 flex items-start justify-between gap-3">
            <div className="min-w-0 flex items-center gap-3">
              {(row.cover_image ?? row.image_url ?? row.logo_url ?? row.avatar_url) && (
                <img src={row.cover_image ?? row.image_url ?? row.logo_url ?? row.avatar_url} alt="" className="h-10 w-10 rounded-lg object-cover" />
              )}
              <div className="min-w-0">
                <div className="font-semibold truncate">{row.title ?? row.name ?? row.company ?? row.degree ?? row.id}</div>
                <div className="text-xs text-muted-foreground truncate">{row.description ?? row.summary ?? row.email ?? ""}</div>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => setEditing(row)} className="text-xs rounded-md px-2 py-1 glass hover:bg-secondary">Edit</button>
              <button disabled={deletingId === row.id} onClick={() => del(row.id)} className="text-xs rounded-md px-2 py-1 glass hover:bg-destructive/20 text-destructive disabled:opacity-60">
                {deletingId === row.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        ))}
        {(data ?? []).length === 0 && <div className="text-sm text-muted-foreground">No items yet.</div>}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4" onClick={() => setEditing(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg glass-strong rounded-2xl p-5 sm:p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="font-display text-xl">{editing.id ? "Edit" : "New"} {title}</h2>
            <div className="mt-4 space-y-3">
              {fields.map((f) => (
                <div key={f.key}>
                  {f.image ? (
                    <ImageUpload
                      label={f.label}
                      folder={table}
                      value={toInput(editing[f.key], f)}
                      onChange={(url) => setEditing({ ...editing, [f.key]: url })}
                    />
                  ) : (
                    <>
                      <label className="text-xs font-medium">{f.label}</label>
                      {f.textarea ? (
                        <textarea rows={3} value={toInput(editing[f.key], f)} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                          className="mt-1 w-full rounded-lg bg-input px-3 py-2 text-sm" />
                      ) : (
                        <input value={toInput(editing[f.key], f)} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                          className="mt-1 w-full rounded-lg bg-input px-3 py-2 text-sm" />
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-5 flex gap-2 justify-end">
              <button onClick={() => setEditing(null)} className="rounded-lg glass px-4 py-2 text-sm">Cancel</button>
              <button disabled={saving} onClick={upsert} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />} {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </div>

      )}
    </div>
  );
}

function ReadOnlyList({ table, queryOpt, title, cols }: { table: string; queryOpt: any; title: string; cols: string[] }) {
  const { data } = useQuery(queryOpt) as { data: any };
  const qc = useQueryClient();
  async function del(id: string) {
    if (!confirm("Delete this record? This action cannot be undone.")) return;
    const { error } = await supabase.from(table as never).delete().eq("id", id);
    if (error) return toast.error(errMessage(error));
    toast.success("Record deleted successfully.");
    qc.invalidateQueries({ queryKey: [table] });
  }
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-display font-bold">{title}</h1>
      <div className="mt-6 space-y-2">
        {(data ?? []).map((row: any) => (
          <div key={row.id} className="glass rounded-xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                {cols.map((c) => (
                  <div key={c} className="text-xs">
                    <span className="text-muted-foreground uppercase tracking-widest">{c}: </span>
                    <span className="whitespace-pre-wrap break-words">{typeof row[c] === "string" ? row[c] : JSON.stringify(row[c])}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => del(row.id)} className="text-xs rounded-md px-2 py-1 glass hover:bg-destructive/20 text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
        {(data ?? []).length === 0 && <div className="text-sm text-muted-foreground">Nothing here yet.</div>}
      </div>
    </div>
  );
}

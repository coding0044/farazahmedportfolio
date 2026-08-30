import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Mail, MapPin, Send, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const schema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  email: z.string().trim().email("Invalid email").max(180),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Faraz Ahmed" },
      { name: "description", content: "Get in touch with Faraz Ahmed." },
      { property: "og:title", content: "Contact — Faraz Ahmed" },
      { property: "og:description", content: "Send a message to start a project." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("messages").insert(parsed.data);
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Message sent! I'll get back to you soon.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 grid md:grid-cols-[1fr_1.4fr] gap-8">
      <motion.aside initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-6 h-fit space-y-4">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Get in touch</div>
        <h2 className="text-3xl font-display font-bold">Let's build something.</h2>
        <p className="text-sm text-muted-foreground">Available for freelance and full-time. Fastest response by email.</p>
        <div className="space-y-3 pt-2 text-sm">
          <a href="mailto:faraz.maju@gmail.com" className="flex items-center gap-3 hover:text-primary"><Mail className="h-4 w-4" /> faraz.maju@gmail.com</a>
          <div className="flex items-center gap-3"><MapPin className="h-4 w-4" /> Karachi, Pakistan</div>
          <div className="flex items-center gap-3"><Github className="h-4 w-4" /> github.com/</div>
          <div className="flex items-center gap-3"><Linkedin className="h-4 w-4" /> linkedin.com/</div>
        </div>
      </motion.aside>

      <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} onSubmit={onSubmit} className="glass-strong rounded-2xl p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
          <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          <Field label="Subject" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} />
        </div>
        <div>
          <label className="text-sm font-medium">Message</label>
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={6}
            required
            className="mt-1 w-full rounded-lg bg-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button
          disabled={loading}
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Send message
        </button>
      </motion.form>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}{required && <span className="text-destructive"> *</span>}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="mt-1 w-full rounded-lg bg-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}

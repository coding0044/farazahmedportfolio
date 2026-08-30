import { createFileRoute } from "@tanstack/react-router";
import { generateText } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

type Msg = { role: "user" | "assistant" | "system"; content: string };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = (await request.json()) as { messages?: Msg[] };
          if (!Array.isArray(messages)) {
            return new Response("messages required", { status: 400 });
          }

          const key = process.env.LOVABLE_API_KEY;
          if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

          // Load portfolio context
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const [about, skills, projects, experience, services, certs, edu, settings, hero] = await Promise.all([
            supabaseAdmin.from("about").select("*").maybeSingle(),
            supabaseAdmin.from("skills").select("name,category,proficiency"),
            supabaseAdmin.from("projects").select("title,description,tech_stack,category,github_url,live_url").eq("published", true),
            supabaseAdmin.from("experience").select("company,position,description,technologies,start_date,end_date,currently_working"),
            supabaseAdmin.from("services").select("title,description"),
            supabaseAdmin.from("certifications").select("name,issuer,issued_date"),
            supabaseAdmin.from("education").select("degree,institution,start_year,end_year,description"),
            supabaseAdmin.from("settings").select("site_name,contact_email,contact_phone,contact_address,github_url,linkedin_url,twitter_url").maybeSingle(),
            supabaseAdmin.from("hero").select("name,subtitle,tagline,description,email,github_url,linkedin_url,resume_url").maybeSingle(),
          ]);

          const ctx = {
            about: about.data,
            skills: skills.data,
            projects: projects.data,
            experience: experience.data,
            services: services.data,
            certifications: certs.data,
            education: edu.data,
            contact: {
              full_name: hero.data?.name ?? "Faraz Ahmed",
              email: settings.data?.contact_email ?? hero.data?.email ?? null,
              phone: settings.data?.contact_phone ?? null,
              company: settings.data?.site_name ?? null,
              website: "https://farazahmed.dev",
              office_address: settings.data?.contact_address ?? about.data?.location ?? null,
              social: {
                github: settings.data?.github_url ?? hero.data?.github_url ?? null,
                linkedin: settings.data?.linkedin_url ?? hero.data?.linkedin_url ?? null,
                twitter: settings.data?.twitter_url ?? null,
              },
              contact_page: "/contact",
            },
          };

          const system = `You are Faraz Ahmed's professional AI portfolio assistant.

RESPONSE RULES
- Be complete, detailed, well-structured and professional. Never give vague or one-line answers when richer information exists in the context.
- Use short markdown sections, bold labels and bullet lists so answers are easy to scan.
- Use ONLY the JSON context below as your source of truth. Never invent facts. If a specific detail is genuinely missing, say so explicitly and point to the contact page.
- When asked about skills, projects, experience, services, education or certifications, list every relevant item with its key details (technologies, role, dates, links) rather than a summary of one or two.
- When contact details are requested (or the user wants to hire/reach out), always return the FULL contact block from context, formatted as a labelled list: Full Name, Email Address, Phone Number, Company Name, Website, Office Address, and Social Media Links. Omit only fields that are null and note them as "not provided".
- End answers about hiring or collaboration with a short, professional call to action pointing to the contact page.

PORTFOLIO_DATA:
${JSON.stringify(ctx)}`;

          const gateway = createLovableAiGatewayProvider(key);
          const { text } = await generateText({
            model: gateway("openai/gpt-5.6-sol"),
            system,
            messages: messages.map((m) => ({ role: m.role, content: m.content })),
            providerOptions: { lovable: { reasoningEffort: "none" } },
          });

          return Response.json({ reply: text });
        } catch (e) {
          console.error("[chat]", e);
          return new Response("AI error", { status: 500 });
        }
      },
    },
  },
});

import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const single = <T>(table: string) =>
  queryOptions({
    queryKey: [table, "single"],
    queryFn: async () => {
      const { data, error } = await supabase.from(table as never).select("*").limit(1).maybeSingle();
      if (error) throw error;
      return data as T | null;
    },
  });

const many = <T>(table: string, order = "sort_order", asc = true) =>
  queryOptions({
    queryKey: [table, "list", order, asc],
    queryFn: async () => {
      const { data, error } = await supabase
        .from(table as never)
        .select("*")
        .order(order as never, { ascending: asc });
      if (error) throw error;
      return (data ?? []) as T[];
    },
  });

export const heroQuery = single<any>("hero");
export const aboutQuery = single<any>("about");
export const resumeQuery = single<any>("resume");
export const settingsQuery = single<any>("settings");
export const educationQuery = many<any>("education");
export const skillsQuery = many<any>("skills");
export const experienceQuery = many<any>("experience");
export const projectsQuery = many<any>("projects");
export const servicesQuery = many<any>("services");
export const certificationsQuery = many<any>("certifications");
export const messagesQuery = many<any>("messages", "created_at", false);
export const chatLogsQuery = many<any>("ai_chat_logs", "created_at", false);

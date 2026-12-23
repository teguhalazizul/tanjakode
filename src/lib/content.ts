import "server-only";
import { createClient } from "@supabase/supabase-js";
import raw from "./content-default.json";
import { hasSupabase, SUPABASE_KEY, SUPABASE_URL } from "./env";
import type { Client, Content, Faq, Project, Service, Settings } from "./types";

const row = (i: number) => ({ id: `default-${i}`, sort: i + 1, published: true });

const defaults: Content = {
  settings: raw.settings,
  services: raw.services.map(([group_name, title, description], i) => ({ ...row(i), group_name, title, description })),
  projects: raw.projects.map((p, i) => ({ ...row(i), ...p })),
  clients: raw.clients.map((c, i) => ({ ...row(i), ...c, background: c.background as Client["background"] })),
  faqs: raw.faqs.map((f, i) => ({ ...row(i), ...f })),
};

export async function getContent(): Promise<Content> {
  if (!hasSupabase) return defaults;
  try {
    const db = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    const list = (table: string) => db.from(table).select("*").eq("published", true).order("sort").throwOnError();
    const [settings, services, projects, clients, faqs] = await Promise.all([
      db.from("settings").select("data").eq("id", 1).single().throwOnError(),
      list("services"),
      list("projects"),
      list("clients"),
      list("faqs"),
    ]);
    return {
      settings: { ...defaults.settings, ...(settings.data.data as Partial<Settings>) },
      services: services.data as Service[],
      projects: projects.data as Project[],
      clients: clients.data as Client[],
      faqs: faqs.data as Faq[],
    };
  } catch (error) {
    // Saat build, website tetap jadi dengan isi bawaan. Setelah online, melempar galat
    // membuat Next.js mempertahankan versi halaman terakhir yang berhasil.
    if (process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV === "development") {
      console.error("Supabase tidak terjangkau, memakai isi bawaan.", error);
      return defaults;
    }
    throw error;
  }
}

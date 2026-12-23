export type Step = { title: string; text: string };

export type Settings = {
  hero_title: string;
  hero_text: string;
  whatsapp: string;
  whatsapp_text: string;
  email: string;
  location: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  linkedin: string;
  seo_title: string;
  seo_description: string;
  steps: Step[];
};

type Row = { id: string; sort: number; published: boolean };
export type Service = Row & { group_name: string; title: string; description: string };
export type Project = Row & { title: string; platform: string; client_label: string; need: string; points: string[]; images: string[] };
export type Client = Row & { name: string; logo: string; background: "light" | "dark"; url: string };
export type Faq = Row & { question: string; answer: string };
export type Message = { id: string; name: string; contact: string; service: string; message: string; is_read: boolean; created_at: string };

export type Content = { settings: Settings; services: Service[]; projects: Project[]; clients: Client[]; faqs: Faq[] };

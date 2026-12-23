export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "list" | "image" | "images";
  required?: boolean;
  max?: number;
  options?: { value: string; label: string }[];
  suggest?: string[];
  hint?: string;
};

export type Resource = {
  table: "services" | "projects" | "clients" | "faqs";
  title: string;
  singular: string;
  intro: string;
  heading: string;
  sub: string;
  thumb?: string;
  fields: Field[];
};

export const RESOURCES: Record<string, Resource> = {
  layanan: {
    table: "services", title: "Layanan", singular: "layanan", heading: "title", sub: "group_name",
    intro: "Layanan dengan kelompok yang sama tampil bersama di website.",
    fields: [
      { name: "title", label: "Nama layanan", type: "text", required: true, max: 120 },
      { name: "group_name", label: "Kelompok", type: "text", required: true, max: 80, suggest: ["Website & aplikasi", "Sistem perusahaan", "Sistem per bidang usaha", "Sistem custom"] },
      { name: "description", label: "Penjelasan singkat", type: "textarea", max: 400 },
    ],
  },
  portofolio: {
    table: "projects", title: "Portofolio", singular: "portofolio", heading: "title", sub: "client_label", thumb: "images",
    intro: "Pakai data contoh di setiap gambar, dan jangan sebut nama klien tanpa izin.",
    fields: [
      { name: "title", label: "Nama sistem", type: "text", required: true, max: 120 },
      { name: "platform", label: "Jenis", type: "select", options: [{ value: "Web", label: "Web" }, { value: "Android", label: "Android" }] , hint: "Android tampil dalam bingkai HP, Web dalam bingkai browser." },
      { name: "client_label", label: "Klien", type: "text", max: 120, hint: "Contoh: Salah satu PT manufaktur di Batam" },
      { name: "need", label: "Kebutuhan", type: "textarea", max: 600 },
      { name: "points", label: "Yang dibangun", type: "list", hint: "Satu poin per baris." },
      { name: "images", label: "Gambar layar", type: "images", hint: "Website menampilkan 2 gambar pertama." },
    ],
  },
  klien: {
    table: "clients", title: "Klien", singular: "klien", heading: "name", sub: "url", thumb: "logo",
    intro: "Logo yang tampil di bagian Klien kami. Pastikan klien sudah mengizinkan.",
    fields: [
      { name: "name", label: "Nama klien", type: "text", required: true, max: 120 },
      { name: "logo", label: "Logo", type: "image" },
      { name: "background", label: "Latar logo", type: "select", options: [{ value: "light", label: "Putih, untuk logo berwarna" }, { value: "dark", label: "Navy, untuk logo putih" }] },
      { name: "url", label: "Alamat website", type: "text", max: 300, hint: "Boleh kosong. Awali dengan https://" },
    ],
  },
  faq: {
    table: "faqs", title: "Tanya jawab", singular: "pertanyaan", heading: "question", sub: "answer",
    intro: "Pertanyaan yang sering diajukan calon klien.",
    fields: [
      { name: "question", label: "Pertanyaan", type: "text", required: true, max: 200 },
      { name: "answer", label: "Jawaban", type: "textarea", required: true, max: 1200 },
    ],
  },
};

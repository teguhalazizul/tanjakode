// Membuat supabase/seed.sql dari src/lib/content-default.json. Jalankan: node scripts/buat-seed.mjs
import { readFileSync, writeFileSync } from "node:fs";
const c = JSON.parse(readFileSync("src/lib/content-default.json", "utf8"));
const q = (v) => (Array.isArray(v) ? `array[${v.map(q).join(", ")}]::text[]` : typeof v === "number" ? v : `'${v.replaceAll("'", "''")}'`);
const insert = (table, rows) => {
  const cols = Object.keys(rows[0]);
  return `insert into public.${table} (${cols.join(", ")}) values\n` + rows.map((r) => `  (${cols.map((k) => q(r[k])).join(", ")})`).join(",\n") + ";\n";
};
const sorted = (rows) => rows.map((r, i) => ({ ...r, sort: i + 1 }));
writeFileSync("supabase/seed.sql", [
  "-- Isi awal website. Hanya dijalankan sekali di database kosong.\n",
  `insert into public.settings (id, data) values (1, ${q(JSON.stringify(c.settings))}::jsonb);\n`,
  insert("services", sorted(c.services.map(([group_name, title, description]) => ({ group_name, title, description })))),
  insert("projects", sorted(c.projects)), insert("clients", sorted(c.clients)), insert("faqs", sorted(c.faqs)),
].join("\n"));

import type { Settings } from "./types";

export const waLink = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

/** 6285185718243 -> 0851-8571-8243 */
export const waDisplay = (number: string) =>
  number.replace(/\D/g, "").replace(/^62/, "0").replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3");

export const socialLinks = (s: Settings) =>
  [["Instagram", s.instagram], ["TikTok", s.tiktok], ["YouTube", s.youtube], ["LinkedIn", s.linkedin]].filter(([, url]) => url);

/** https://www.linkedin.com/in/tanjakode/ -> @tanjakode */
export const handle = (url: string) => `@${url.split("?")[0].replace(/\/+$/, "").split("/").pop()!.replace(/^@/, "")}`;

export const waLink = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

/** 6285185718243 -> 0851-8571-8243 */
export const waDisplay = (number: string) =>
  number.replace(/\D/g, "").replace(/^62/, "0").replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3");

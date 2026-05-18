export function slugify(text: string): string {
  if (!text) return "landing";
  
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD") // Split accented characters into letter + accent
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/ñ/g, "n") // Replace ñ with n
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars except hyphens
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .trim()
    .replace(/^-+/, "") // Trim - from start
    .replace(/-+$/, ""); // Trim - from end
}

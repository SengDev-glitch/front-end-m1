export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
export function productSlug(id: number, title: string) {
  return `${id}-${slugify(title)}`;
}

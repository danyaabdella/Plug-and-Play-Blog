import type { BlogCategory } from "./types"

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
}

export function categoryLabel(cat: BlogCategory): string {
  switch (cat) {
    case "jobs":
      return "Jobs"
    case "announcements":
      return "Announcements"
    case "new-products":
      return "New Products"
    case "discounts":
      return "Discounts"
    default:
      return cat
  }
}

export function formatDate(d: string | null | undefined) {
  if (!d) return ""
  try {
    return new Date(d).toLocaleDateString()
  } catch {
    return d as string
  }
}

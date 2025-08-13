export type BlogCategory = "jobs" | "announcements" | "products" | "discounts"
export type PostStatus = "draft" | "published"

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  category: BlogCategory
  status: PostStatus
  cover_image_url: string | null
  tags: string[] | null
  author: string | null
  created_at: string
  updated_at: string
  published_at: string | null
  metadata: Record<string, unknown> | null
}

export const BLOG_CATEGORIES: { value: BlogCategory; label: string }[] = [
  { value: "jobs", label: "Jobs" },
  { value: "announcements", label: "Announcements" },
  { value: "products", label: " Products" },
  { value: "discounts", label: "Discounts" },
]

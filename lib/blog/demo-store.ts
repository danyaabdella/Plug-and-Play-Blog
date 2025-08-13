"use client"

import type { BlogPost, BlogCategory } from "./types"
import { getDemoPosts } from "./demo"
import { slugify } from "./utils"

let posts: BlogPost[] = getDemoPosts()

export function demoGetAll(): BlogPost[] {
  return [...posts]
}

export function demoGetBySlug(slug: string): BlogPost | null {
  return posts.find((p) => p.slug === slug) ?? null
}

export function demoGetByCategory(category: BlogCategory): BlogPost[] {
  return posts.filter((p) => p.category === category)
}

export function demoAddPost(input: Omit<BlogPost, "id" | "created_at" | "updated_at" | "slug"> & { slug?: string }) {
  const now = new Date().toISOString()
  const slug = input.slug && input.slug.length ? slugify(input.slug) : slugify(input.title)
  const post: BlogPost = {
    ...input,
    id: crypto.randomUUID(),
    slug,
    created_at: now,
    updated_at: now,
  }
  posts = [post, ...posts]
  return post
}

export function demoUpdatePost(id: string, patch: Partial<BlogPost>) {
  posts = posts.map((p) => (p.id === id ? { ...p, ...patch, updated_at: new Date().toISOString() } : p))
}

export function demoDeletePost(id: string) {
  posts = posts.filter((p) => p.id !== id)
}

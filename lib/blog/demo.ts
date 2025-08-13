import type { BlogPost, BlogCategory } from "./types"
import { slugify } from "./utils"

function make(title: string, category: BlogCategory, content: string, extra?: Partial<BlogPost>): BlogPost {
  const now = new Date()
  const slug = slugify(title)
  return {
    id: crypto.randomUUID(),
    title,
    slug,
    excerpt: content.replace(/<[^>]+>/g, "").slice(0, 140),
    content,
    category,
    status: "published",
    cover_image_url: "/placeholder.svg?height=400&width=800",
    tags: ["demo"],
    author: "Zemenay Team",
    created_at: now.toISOString(),
    updated_at: now.toISOString(),
    published_at: now.toISOString(),
    metadata: null,
    ...extra,
  }
}

export function getDemoPosts(): BlogPost[] {
  return [
    make(
      "We’re hiring: Frontend Interns",
      "jobs",
      "<p>Join Zemenay Tech Solutions as a Frontend Intern. Work with Next.js, Tailwind, and Supabase on real products.</p>",
      { tags: ["careers", "frontend", "internship"] },
    ),
    make(
      "Summer Internship Program 2025",
      "jobs",
      "<p>Applications are open for our 12-week internship program. Learn, build, and ship with mentorship.</p>",
    ),
    make(
      "Zemenay 2.0 Launch: Faster, Bolder",
      "announcements",
      "<p>We shipped a new brand and performance improvements across all sites. Enjoy a faster, bolder experience.</p>",
      { tags: ["launch"] },
    ),
    make(
      "Community Hackathon: Build Plug-and-Play Blog",
      "announcements",
      "<p>Join our open hackathon to solve real bottlenecks: build a modular blog kit for Next.js + Supabase.</p>",
      { tags: ["hackathon"] },
    ),
    make(
      "Introducing AI Content Assistant",
      "new-products",
      "<p>Draft, summarize, and tag posts faster with our AI Content Assistant. Integrated into the admin dashboard.</p>",
      { tags: ["ai", "assistant"] },
    ),
    make(
      "Zemenay CMS Blocks",
      "new-products",
      "<p>Drag-and-drop content blocks for landing pages and articles. Works out of the box with your design tokens.</p>",
    ),
    make(
      "Launch Discount: 30% off Services",
      "discounts",
      "<p>For a limited time, get 30% off implementation and integration services for the blog kit.</p>",
      { tags: ["promo"] },
    ),
    make(
      "Startup Bundle: Save 40% on Setup",
      "discounts",
      "<p>Early-stage teams can claim a 40% discount on setup and onboarding packages for the first month.</p>",
    ),
  ]
}

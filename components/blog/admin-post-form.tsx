"use client"

import type React from "react"
import { useState } from "react"
import { BLOG_CATEGORIES, type BlogCategory, type PostStatus } from "@/lib/blog/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { demoAddPost } from "@/lib/blog/demo-store"

export interface AdminPostFormProps {
  defaultCategory?: BlogCategory
  onCreated?: () => void
}

export function AdminPostForm(props: AdminPostFormProps = { defaultCategory: "announcements" }) {
  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState<BlogCategory>(props.defaultCategory ?? "announcements")
  const [status, setStatus] = useState<PostStatus>("published")
  const [cover, setCover] = useState("")
  const [author, setAuthor] = useState("")
  const [tags, setTags] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      demoAddPost({
        title,
        excerpt: excerpt || null,
        content,
        category,
        status,
        cover_image_url: cover || null,
        author: author || null,
        tags: tags
          ? tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : null,
        published_at: status === "published" ? new Date().toISOString() : null,
        metadata: null,
      })
      toast({ title: "Post created (demo)", description: "This is demo data only." })
      setTitle("")
      setExcerpt("")
      setContent("")
      setCover("")
      setAuthor("")
      setTags("")
      props.onCreated?.()
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message ?? "Failed to create post" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Post</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="excerpt">Excerpt</Label>
            <Textarea id="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="content">Content (HTML)</Label>
            <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} rows={8} required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as BlogCategory)}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {BLOG_CATEGORIES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as any)}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="author">Author</Label>
              <Input id="author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Optional" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="cover">Cover Image URL</Label>
              <Input id="cover" value={cover} onChange={(e) => setCover(e.target.value)} placeholder="https://..." />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tags">Tags (comma-separated)</Label>
              <Input
                id="tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="ai, nextjs, supabase"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" className="bg-rose-600 hover:bg-rose-700" disabled={loading}>
              {loading ? "Saving..." : "Save (Demo)"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

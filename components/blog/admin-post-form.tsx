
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
import { supabase } from "@/lib/supabaseClient"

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
  const [seoTitle, setSeoTitle] = useState("")
  const [seoDescription, setSeoDescription] = useState("")
  const [seoKeywords, setSeoKeywords] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await supabase().from("posts").insert({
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
              .join(",")
          : null,
        seo_metadata: {
          title: seoTitle || null,
          description: seoDescription || null,
          keywords: seoKeywords
            ? seoKeywords
                .split(",")
                .map((k) => k.trim())
                .filter(Boolean)
            : null,
        },
        published_at: status === "published" ? new Date().toISOString() : null,
      })
      if (error) throw error
      toast({ title: "Post created" })
      setTitle("")
      setExcerpt("")
      setContent("")
      setCover("")
      setAuthor("")
      setTags("")
      setSeoTitle("")
      setSeoDescription("")
      setSeoKeywords("")
      props.onCreated?.()
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message ?? "Failed to create post" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card >
      {/* <CardHeader>
        <CardTitle>Create Post</CardTitle>
      </CardHeader> */}
      <CardContent className="max-w-2xl max-h-[60vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="excerpt">Excerpt</Label>
            <Textarea id="excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} maxLength={200} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="content">Content (HTML)</Label>
            <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} rows={6} maxLength={1000} style={{ resize: "vertical", maxHeight: "300px" }} required />
          </div>

          <div className="grid gap-4 sm:grid-cols-3 gap-4">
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

          <div className="grid gap-4 sm:grid-cols-2 gap-4">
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

          <div className="grid gap-4">
            <h3 className="font-semibold">SEO Metadata</h3>
            <div className="grid gap-2">
              <Label htmlFor="seo_title">SEO Title</Label>
              <Input id="seo_title" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="Optional" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="seo_description">SEO Description</Label>
              <Textarea id="seo_description" value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} rows={3} maxLength={160} style={{ resize: "vertical", maxHeight: "200px" }} placeholder="Optional" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="seo_keywords">SEO Keywords (comma-separated)</Label>
              <Input
                id="seo_keywords"
                value={seoKeywords}
                onChange={(e) => setSeoKeywords(e.target.value)}
                placeholder="keyword1, keyword2"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" className="bg-rose-600 hover:bg-rose-700" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
"use client"

import { useEffect, useMemo, useState } from "react"
import type { BlogPost, BlogCategory } from "@/lib/blog/types"
import { categoryLabel, formatDate } from "@/lib/blog/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { demoDeletePost, demoGetByCategory, demoUpdatePost } from "@/lib/blog/demo-store"

export interface AdminPostsTableProps {
  category: BlogCategory
  refreshKey?: number
}

export function AdminPostsTable(props: AdminPostsTableProps) {
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const posts = useMemo(() => {
    const all = demoGetByCategory(props.category)
    if (!search) return all
    const s = search.toLowerCase()
    return all.filter((p) => p.title.toLowerCase().includes(s) || p.slug.toLowerCase().includes(s))
  }, [props.category, search, props.refreshKey])

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(t)
  }, [props.category, props.refreshKey])

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Input
          placeholder={`Search ${categoryLabel(props.category)}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="outline" onClick={() => setLoading(true)}>
          {loading ? "Loading..." : "Refresh"}
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="py-2 pr-4">Title</th>
              <th className="py-2 pr-4">Status</th>
              <th className="py-2 pr-4">Published</th>
              <th className="py-2 pr-4">Updated</th>
              <th className="py-2 pr-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p: BlogPost) => (
              <tr key={p.id} className="border-t">
                <td className="py-2 pr-4">
                  <div className="font-medium">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.slug}</div>
                </td>
                <td className="py-2 pr-4 capitalize">{p.status}</td>
                <td className="py-2 pr-4">{formatDate(p.published_at)}</td>
                <td className="py-2 pr-4">{formatDate(p.updated_at)}</td>
                <td className="py-2 pr-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      demoUpdatePost(p.id, {
                        status: p.status === "published" ? "draft" : "published",
                        published_at: p.status === "published" ? null : new Date().toISOString(),
                      })
                      toast({ title: "Updated (demo)", description: "Status toggled in demo store." })
                    }}
                  >
                    {p.status === "published" ? "Unpublish" : "Publish"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      if (!confirm("Delete this post?")) return
                      demoDeletePost(p.id)
                      toast({ title: "Deleted (demo)", description: "Post removed from demo store." })
                    }}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}

            {!posts.length && !loading && (
              <tr>
                <td className="py-6 text-muted-foreground" colSpan={5}>
                  No posts in {categoryLabel(props.category)} yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

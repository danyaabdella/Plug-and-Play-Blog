"use client"

import { useEffect, useState } from "react"
import { BLOG_CATEGORIES, type BlogCategory, type PostStatus } from "@/lib/blog/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export interface BlogFiltersProps {
  defaultCategory?: BlogCategory | "all"
  defaultStatus?: PostStatus | "all"
  onChange?: (filters: { category: BlogCategory | "all"; status: PostStatus | "all"; search: string }) => void
}

export function BlogFilters(props: BlogFiltersProps = { defaultCategory: "all", defaultStatus: "all" }) {
  const [category, setCategory] = useState<BlogCategory | "all">(props.defaultCategory ?? "all")
  const [status, setStatus] = useState<PostStatus | "all">(props.defaultStatus ?? "all")
  const [search, setSearch] = useState("")

  useEffect(() => {
    props.onChange?.({ category, status, search })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, status, search])

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-3")}>
      <div>
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={(v) => setCategory(v as any)}>
          <SelectTrigger id="category" className="mt-1">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {BLOG_CATEGORIES.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="status">Status</Label>
        <Select value={status} onValueChange={(v) => setStatus(v as any)}>
          <SelectTrigger id="status" className="mt-1">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="search">Search</Label>
        <div className="mt-1 flex gap-2">
          <Input
            id="search"
            placeholder="Title or content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="outline" onClick={() => setSearch("")}>
            Clear
          </Button>
        </div>
      </div>
    </div>
  )
}

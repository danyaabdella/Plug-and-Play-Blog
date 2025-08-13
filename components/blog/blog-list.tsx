"use client"

import { useEffect, useMemo, useState } from "react"
import type { BlogCategory, PostStatus } from "@/lib/blog/types"
import { formatDate } from "@/lib/blog/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import Image from "next/image"
import { demoGetAll } from "@/lib/blog/demo-store"

export interface BlogListProps {
  category?: BlogCategory | "all"
  status?: PostStatus | "all"
  search?: string
  pageSize?: number
}

export function BlogList(props: BlogListProps = { pageSize: 12, category: "all", status: "published", search: "" }) {
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const pageSize = props.pageSize ?? 12

  const allPosts = useMemo(() => demoGetAll(), [])
  const filtered = useMemo(() => {
    let result = [...allPosts]
    if (props.category && props.category !== "all") result = result.filter((p) => p.category === props.category)
    if (props.status && props.status !== "all") result = result.filter((p) => p.status === props.status)
    if (props.search) {
      const s = props.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(s) || p.slug.toLowerCase().includes(s) || p.content.toLowerCase().includes(s),
      )
    }
    return result
  }, [allPosts, props.category, props.status, props.search])

  const pagePosts = filtered.slice(page * pageSize, page * pageSize + pageSize)

  useEffect(() => {
    setPage(0)
  }, [props.category, props.status, props.search, pageSize])

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300) // small shimmer delay
    return () => clearTimeout(t)
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-1/3 mt-2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-4 w-full mt-4" />
              <Skeleton className="h-4 w-3/4 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!pagePosts.length) {
    return <div className="text-muted-foreground">No posts found.</div>
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pagePosts.map((post) => (
          <Card key={post.id} className="overflow-hidden">
            <CardHeader className="space-y-2">
              <CardTitle className="line-clamp-2">{post.title}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="capitalize">
                  {post.category.replace("-", " ")}
                </Badge>
                {post.status === "draft" && <Badge variant="destructive">Draft</Badge>}
                {post.published_at && (
                  <span className="text-xs text-muted-foreground">{formatDate(post.published_at)}</span>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative aspect-[16/9] rounded-md overflow-hidden bg-muted">
                <Image
                  src={
                    post.cover_image_url ||
                    "/placeholder.svg?height=360&width=640&query=rose%20pink%20gradient%20cover%20image" ||
                    "/placeholder.svg"
                  }
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt || post.content.slice(0, 180)}</p>
              <div className="flex gap-2">
                <a href={`/blog/${post.slug}`} className="text-rose-600 hover:underline">
                  Read more
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center gap-3">
        <Button variant="outline" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
          Previous
        </Button>
        <Button className="bg-rose-600 hover:bg-rose-700" onClick={() => setPage((p) => p + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}

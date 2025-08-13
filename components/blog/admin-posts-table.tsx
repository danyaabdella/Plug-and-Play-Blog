// "use client"

// import { useEffect, useMemo, useState } from "react"
// import type { BlogPost, BlogCategory } from "@/lib/blog/types"
// import { categoryLabel, formatDate } from "@/lib/blog/utils"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { useToast } from "@/hooks/use-toast"
// import { demoDeletePost, demoGetByCategory, demoUpdatePost } from "@/lib/blog/demo-store"

// export interface AdminPostsTableProps {
//   category: BlogCategory
//   refreshKey?: number
// }

// export function AdminPostsTable(props: AdminPostsTableProps) {
//   const [search, setSearch] = useState("")
//   const [loading, setLoading] = useState(true)
//   const { toast } = useToast()

//   const posts = useMemo(() => {
//     const all = demoGetByCategory(props.category)
//     if (!search) return all
//     const s = search.toLowerCase()
//     return all.filter((p) => p.title.toLowerCase().includes(s) || p.slug.toLowerCase().includes(s))
//   }, [props.category, search, props.refreshKey])

//   useEffect(() => {
//     const t = setTimeout(() => setLoading(false), 300)
//     return () => clearTimeout(t)
//   }, [props.category, props.refreshKey])

//   return (
//     <div className="space-y-3">
//       <div className="flex items-center gap-2">
//         <Input
//           placeholder={`Search ${categoryLabel(props.category)}...`}
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <Button variant="outline" onClick={() => setLoading(true)}>
//           {loading ? "Loading..." : "Refresh"}
//         </Button>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead>
//             <tr className="text-left text-muted-foreground">
//               <th className="py-2 pr-4">Title</th>
//               <th className="py-2 pr-4">Status</th>
//               <th className="py-2 pr-4">Published</th>
//               <th className="py-2 pr-4">Updated</th>
//               <th className="py-2 pr-4">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {posts.map((p: BlogPost) => (
//               <tr key={p.id} className="border-t">
//                 <td className="py-2 pr-4">
//                   <div className="font-medium">{p.title}</div>
//                   <div className="text-xs text-muted-foreground">{p.slug}</div>
//                 </td>
//                 <td className="py-2 pr-4 capitalize">{p.status}</td>
//                 <td className="py-2 pr-4">{formatDate(p.published_at)}</td>
//                 <td className="py-2 pr-4">{formatDate(p.updated_at)}</td>
//                 <td className="py-2 pr-4 flex gap-2">
//                   <Button
//                     size="sm"
//                     variant="secondary"
//                     onClick={() => {
//                       demoUpdatePost(p.id, {
//                         status: p.status === "published" ? "draft" : "published",
//                         published_at: p.status === "published" ? null : new Date().toISOString(),
//                       })
//                       toast({ title: "Updated (demo)", description: "Status toggled in demo store." })
//                     }}
//                   >
//                     {p.status === "published" ? "Unpublish" : "Publish"}
//                   </Button>
//                   <Button
//                     size="sm"
//                     variant="destructive"
//                     onClick={() => {
//                       if (!confirm("Delete this post?")) return
//                       demoDeletePost(p.id)
//                       toast({ title: "Deleted (demo)", description: "Post removed from demo store." })
//                     }}
//                   >
//                     Delete
//                   </Button>
//                 </td>
//               </tr>
//             ))}

//             {!posts.length && !loading && (
//               <tr>
//                 <td className="py-6 text-muted-foreground" colSpan={5}>
//                   No posts in {categoryLabel(props.category)} yet.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }
"use client"

import { useEffect, useState } from "react"
import { type BlogCategory } from "@/lib/blog/types"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { supabase } from "@/lib/supabaseClient"

interface Post {
  id: number
  title: string
  author: string | null
  status: "draft" | "published"
  created_at: string
}

interface AdminPostsTableProps {
  category: BlogCategory
  refreshKey: number
}

export function AdminPostsTable({ category, refreshKey }: AdminPostsTableProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true)
      try {
        const { data, error } = await supabase()
          .from("posts")
          .select("id, title, author, status, created_at")
          .eq("category", category)
          .order("created_at", { ascending: false })

        if (error) throw error
        setPosts(data || [])
      } catch (err: any) {
        toast({ variant: "destructive", title: "Error", description: err.message ?? "Failed to fetch posts" })
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [category, refreshKey])

  async function handleDelete(id: number) {
    try {
      const { error } = await supabase().from("posts").delete().eq("id", id)
      if (error) throw error
      setPosts((prev) => prev.filter((p) => p.id !== id))
      toast({ title: "Post deleted" })
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message ?? "Failed to delete post" })
    }
  }

  async function handleToggleStatus(post: Post) {
    const newStatus = post.status === "draft" ? "published" : "draft"
    const publishedAt = newStatus === "published" ? new Date().toISOString() : null

    try {
      const { error } = await supabase()
        .from("posts")
        .update({ status: newStatus, published_at: publishedAt })
        .eq("id", post.id)

      if (error) throw error
      setPosts((prev) =>
        prev.map((p) => (p.id === post.id ? { ...p, status: newStatus } : p))
      )
      toast({ title: `Post ${newStatus}` })
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message ?? "Failed to update status" })
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Author</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id}>
            <TableCell>{post.title}</TableCell>
            <TableCell>{post.author || "Anonymous"}</TableCell>
            <TableCell>
              <Badge variant={post.status === "published" ? "default" : "secondary"}>
                {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
              </Badge>
            </TableCell>
            <TableCell>{new Date(post.created_at).toLocaleDateString()}</TableCell>
            <TableCell className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleToggleStatus(post)}
              >
                {post.status === "draft" ? "Publish" : "Unpublish"}
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm">
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete the post.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleDelete(post.id)}>
                      Continue
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </TableCell>
          </TableRow>
        ))}
        {posts.length === 0 && (
          <TableRow>
            <TableCell colSpan={5} className="text-center">
              No posts found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
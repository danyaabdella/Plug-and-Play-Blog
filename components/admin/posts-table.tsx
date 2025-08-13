"use client"
import type { BlogPost } from "@/lib/blog/types"
import { formatTime } from "@/lib/blog/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Edit, Trash2, Eye } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface PostsTableProps {
  posts: BlogPost[]
  onEdit: (post: BlogPost) => void
  onDelete: (postId: string) => void
}

export function PostsTable({ posts, onEdit, onDelete }: PostsTableProps) {
  const { toast } = useToast()

  const handleDelete = (post: BlogPost) => {
    if (confirm(`Are you sure you want to delete "${post.title}"?`)) {
      onDelete(post.id)
      toast({
        title: "Post deleted",
        description: "The blog post has been removed successfully.",
      })
    }
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No posts found in this category</p>
        <p className="text-sm text-muted-foreground mt-1">Click the + button to create your first post</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Title</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Author</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Published</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Reading Time</th>
              <th className="text-right py-3 px-4 font-medium text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50">
                <td className="py-4 px-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 line-clamp-1">{post.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-1 mt-1">{post.excerpt}</p>
                      {post.featured && (
                        <Badge variant="secondary" className="mt-2 bg-yellow-100 text-yellow-800">
                          Featured
                        </Badge>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <Badge
                    variant={post.status === "published" ? "default" : "secondary"}
                    className={
                      post.status === "published"
                        ? "bg-green-100 text-green-800 hover:bg-green-100"
                        : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                    }
                  >
                    {post.status}
                  </Badge>
                </td>
                <td className="py-4 px-4 text-sm text-gray-900">{post.author || "—"}</td>
                <td className="py-4 px-4 text-sm text-gray-500">{formatTime(post.published_at)}</td>
                <td className="py-4 px-4 text-sm text-gray-500">{post.reading_time} min</td>
                <td className="py-4 px-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => window.open(`/blog/${post.slug}`, "_blank")}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Post
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(post)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Post
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(post)} className="text-red-600 focus:text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Post
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

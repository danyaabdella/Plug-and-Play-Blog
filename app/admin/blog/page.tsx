
// "use client"

// import { useEffect, useState } from "react"
// import { useRouter } from "next/navigation"
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
// import { BLOG_CATEGORIES, type BlogCategory } from "@/lib/blog/types"
// import { AdminPostForm } from "@/components/blog/admin-post-form"
// import { AdminPostsTable } from "@/components/blog/admin-posts-table"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
// import { AdminNav } from "@/components/nav/admin-nav"
// import { Badge } from "@/components/ui/badge"
// import { Button } from "@/components/ui/button"
// import { Plus } from "lucide-react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { supabase } from "@/lib/supabaseClient"

// export default function AdminBlogPage() {
//   const router = useRouter()
//   const [ready, setReady] = useState(false)
//   const [tab, setTab] = useState<BlogCategory>("announcements")
//   const [refreshKey, setRefreshKey] = useState(0)
//   const [isFormOpen, setIsFormOpen] = useState(false)

//   useEffect(() => {
//     const checkSession = async () => {
//       const { data: sessionData, error } = await supabase().auth.getSession()
//       if (error || !sessionData.session) {
//         router.replace("/admin/login")
//       } else {
//         setReady(true)
//       }
//     }
//     checkSession()
//   }, [router])

//   if (!ready) return null

//   return (
//     <>
//       <AdminNav />
//       <main className="container mx-auto max-w-6xl px-4 py-10">
//         <div className="flex items-center gap-3">
//           <h1 className="text-3xl font-extrabold tracking-tight">Blog Admin</h1>
//           <Badge className="bg-rose-600 hover:bg-rose-700">Demo</Badge>
//         </div>
//         <p className="text-muted-foreground mt-2">
//           Manage separate sections for Jobs, Announcements, New Products, and Discounts.
//         </p>

//         <Tabs value={tab} onValueChange={(v) => setTab(v as BlogCategory)} className="mt-8">
//           <div className="flex items-center justify-between">
//             <TabsList className="flex flex-wrap">
//               {BLOG_CATEGORIES.map((c) => (
//                 <TabsTrigger key={c.value} value={c.value} className="capitalize">
//                   {c.label}
//                 </TabsTrigger>
//               ))}
//             </TabsList>
//             <TooltipProvider>
//               <Tooltip>
//                 <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
//                   <DialogTrigger asChild>
//                     <TooltipTrigger asChild>
//                       <Button variant="outline" size="icon" className="ml-2">
//                         <Plus className="h-4 w-4" />
//                       </Button>
//                     </TooltipTrigger>
//                   </DialogTrigger>
//                   <TooltipContent>
//                     <p>Add Post</p>
//                   </TooltipContent>
//                   <DialogContent className="sm:max-w-[600px]">
//                     <DialogHeader>
//                       <DialogTitle>Create Post</DialogTitle>
//                     </DialogHeader>
//                     <AdminPostForm 
//                       defaultCategory={tab} 
//                       onCreated={() => {
//                         setRefreshKey((k) => k + 1)
//                         setIsFormOpen(false)
//                       }} 
//                     />
//                   </DialogContent>
//                 </Dialog>
//               </Tooltip>
//             </TooltipProvider>
//           </div>

//           {BLOG_CATEGORIES.map((c) => (
//             <TabsContent key={c.value} value={c.value} className="space-y-6">
//               <AdminPostsTable category={c.value} refreshKey={refreshKey} />
//             </TabsContent>
//           ))}
//         </Tabs>
//       </main>
//     </>
//   )
// }

"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { BLOG_CATEGORIES, type BlogCategory } from "@/lib/blog/types"
import { AdminPostForm } from "@/components/blog/admin-post-form"
import { AdminPostsTable } from "@/components/blog/admin-posts-table"
import { AdminNav } from "@/components/nav/admin-nav"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { supabase } from "@/lib/supabaseClient"

export default function AdminBlogPage() {
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState<BlogCategory>("announcements")
  const [refreshKey, setRefreshKey] = useState(0)
  const [isFormOpen, setIsFormOpen] = useState(false)

  useEffect(() => {
    const checkSession = async () => {
      const { data: sessionData, error } = await supabase().auth.getSession()
      if (error || !sessionData.session) {
        router.replace("/admin/login")
      } else {
        setReady(true)
      }
    }
    checkSession()
  }, [router])

  if (!ready) return null

  return (
    <>
      <AdminNav />
      <main className="container mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-extrabold tracking-tight">Blog Admin</h1>
        </div>
        <p className="text-muted-foreground mt-2">
          Manage separate sections for Jobs, Announcements, New Products, and Discounts.
        </p>

        <Tabs value={tab} onValueChange={(v) => setTab(v as BlogCategory)} className="mt-8">
          <div className="flex items-center justify-between">
            <TabsList className="flex flex-wrap">
              {BLOG_CATEGORIES.map((c) => (
                <TabsTrigger key={c.value} value={c.value} className="capitalize">
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TooltipProvider>
              <Tooltip>
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                  <DialogTrigger asChild>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="icon" className="ml-2">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                  </DialogTrigger>
                  <TooltipContent>
                    <p>Add Post</p>
                  </TooltipContent>
                  <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Create Post</DialogTitle>
                    </DialogHeader>
                    <AdminPostForm 
                      defaultCategory={tab} 
                      onCreated={() => {
                        setRefreshKey((k) => k + 1)
                        setIsFormOpen(false)
                      }} 
                    />
                  </DialogContent>
                </Dialog>
              </Tooltip>
            </TooltipProvider>
          </div>

          {BLOG_CATEGORIES.map((c) => (
            <TabsContent key={c.value} value={c.value} className="space-y-6">
              <AdminPostsTable category={c.value} refreshKey={refreshKey} />
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </>
  )
}
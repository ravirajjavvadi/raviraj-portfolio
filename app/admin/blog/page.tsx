import { Plus, Edit2, Trash2 } from 'lucide-react'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-grotesk">Neural Blog</h1>
          <p className="text-sm text-text-muted mt-1">Write, publish, and manage your technical articles.</p>
        </div>
        <button className="btn-neon btn-neon-outline py-2 px-4 text-sm flex items-center gap-2 border-neon-purple text-neon-purple hover:bg-neon-purple/10 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]">
          <Plus className="w-4 h-4" /> Compose Post
        </button>
      </div>

      <div className="glass-card p-12 rounded-2xl border border-white/5 border-dashed flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full glass-card border border-white/10 flex items-center justify-center mb-4">
          <span className="text-2xl">✍️</span>
        </div>
        <h3 className="text-lg font-bold text-white font-grotesk mb-2">No transmissions logged</h3>
        <p className="text-text-muted text-sm max-w-sm mb-6">You haven&apos;t written any blog posts yet. Click Compose to share your neural patterns.</p>
        <button className="btn-neon btn-neon-outline py-2 px-6 text-sm border-white/20 text-white hover:text-neon-cyan hover:border-neon-cyan">
          Compose First Post
        </button>
      </div>
    </div>
  )
}

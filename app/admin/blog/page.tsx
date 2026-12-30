import { Plus } from 'lucide-react'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function AdminBlogPage() {
  let posts: any[] = []
  let dbError = false

  try {
    posts = await prisma.blogPost.findMany({
      orderBy: { createdAt: 'desc' },
    })
  } catch (err) {
    console.error('Admin Blog Fetch Error:', err)
    dbError = true
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-grotesk">Neural Blog</h1>
          <p className="text-sm text-text-muted mt-1">Write, publish, and manage your technical articles.</p>
        </div>
        <button
          disabled
          title="Blog editor coming soon"
          className="btn-neon btn-neon-outline py-2 px-4 text-sm flex items-center gap-2 border-neon-purple text-neon-purple opacity-60 cursor-not-allowed"
        >
          <Plus className="w-4 h-4" /> Compose Post
        </button>
      </div>

      {dbError && (
        <div className="glass-card p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm font-mono">
          Database unreachable. Check /api/health and verify DATABASE_URL.
        </div>
      )}

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post) => (
            <div key={post.id} className="glass-card p-6 rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-grotesk font-bold text-white">{post.title}</h3>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${post.published ? 'bg-neon-green/10 text-neon-green' : 'bg-white/10 text-text-muted'}`}>
                  {post.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <p className="text-sm text-text-secondary line-clamp-2">{post.excerpt}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 rounded-2xl border border-white/5 border-dashed flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full glass-card border border-white/10 flex items-center justify-center mb-4">
            <span className="text-2xl">✍️</span>
          </div>
          <h3 className="text-lg font-bold text-white font-grotesk mb-2">No transmissions logged</h3>
          <p className="text-text-muted text-sm max-w-sm">You haven&apos;t written any blog posts yet. Once the blog composer is enabled, your articles will appear here.</p>
        </div>
      )}
    </div>
  )
}

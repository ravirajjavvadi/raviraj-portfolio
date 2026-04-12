import { Eye, MessageSquare, FileCode2, Image } from 'lucide-react'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  let projectsCount = 0, postsCount = 0, messagesCount = 0, viewsCount = 0
  let recentMessages: any[] = []

  try {
    const [pCount, bCount, mCount, vCount] = await Promise.all([
      prisma.project.count(),
      prisma.blogPost.count(),
      prisma.message.count(),
      prisma.pageView.count(),
    ])
    projectsCount = pCount
    postsCount = bCount
    messagesCount = mCount
    viewsCount = vCount

    recentMessages = await prisma.message.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    })
  } catch (err) {
    console.error('Admin Dashboard Data Fetch Error:', err)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-grotesk">Dashboard Overview</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', value: projectsCount, icon: FileCode2, color: 'text-neon-cyan' },
          { label: 'Blog Posts', value: postsCount, icon: Image, color: 'text-neon-purple' },
          { label: 'Messages', value: messagesCount, icon: MessageSquare, color: 'text-neon-pink' },
          { label: 'Page Views', value: viewsCount, icon: Eye, color: 'text-neon-green' },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-6 rounded-2xl border border-white/5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-mono text-text-muted">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color} opacity-80`} />
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card mt-8 p-6 rounded-2xl border border-white/5">
        <h2 className="text-lg font-bold text-white font-grotesk mb-4">Recent Transmissions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-white/5 text-text-muted font-mono text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Sender</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3 rounded-tr-lg">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentMessages.map((msg: any) => (
                <tr key={msg.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="px-4 py-3 text-white">{msg.name}</td>
                  <td className="px-4 py-3 text-text-secondary truncate max-w-xs">{msg.subject}</td>
                  <td className="px-4 py-3 text-text-muted font-mono">{msg.createdAt.toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${msg.read ? 'bg-white/10 text-white' : 'bg-neon-cyan/20 text-neon-cyan'}`}>
                      {msg.read ? 'Read' : 'New'}
                    </span>
                  </td>
                </tr>
              ))}
              {recentMessages.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-text-muted">No transmissions received yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

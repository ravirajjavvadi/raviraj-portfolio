import { Eye, MessageSquare, FileCode2, BookOpen, ArrowUpRight, Plus, Settings, Activity } from 'lucide-react'
import { prisma } from '@/lib/db'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  let projectsCount = 0,
    postsCount = 0,
    messagesCount = 0,
    viewsCount = 0
  let recentMessages: any[] = []
  let dbError = false

  try {
    const [pCount, bCount, mCount, vCount, msgs] = await Promise.all([
      prisma.project.count(),
      prisma.blogPost.count(),
      prisma.message.count(),
      prisma.pageView.count(),
      prisma.message.findMany({
        take: 6,
        orderBy: { createdAt: 'desc' },
      }),
    ])
    projectsCount = pCount
    postsCount = bCount
    messagesCount = mCount
    viewsCount = vCount
    recentMessages = msgs
  } catch (err) {
    console.error('Admin Dashboard Data Fetch Error:', err)
    dbError = true
  }

  const stats = [
    { label: 'Projects', value: projectsCount, icon: FileCode2, color: 'text-[#FF8A33]', border: 'border-[#FF6B00]/25' },
    { label: 'Blog Posts', value: postsCount, icon: BookOpen, color: 'text-[#FCD34D]', border: 'border-[#FBBF24]/25' },
    { label: 'Messages', value: messagesCount, icon: MessageSquare, color: 'text-[#FDA4AF]', border: 'border-[#FB7185]/25' },
    { label: 'Page Views', value: viewsCount, icon: Eye, color: 'text-[#34D399]', border: 'border-[#10B981]/25' },
  ]

  return (
    <div className="max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF8A33] mb-1">
            Mission Control
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-grotesk">
            Dashboard Overview
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/projects" className="btn-neon btn-neon-primary !py-2 !px-4 !text-xs">
            <Plus className="w-3.5 h-3.5" /> Manage Projects
          </Link>
          <Link href="/admin/settings" className="btn-neon btn-neon-outline !py-2 !px-4 !text-xs">
            <Settings className="w-3.5 h-3.5" /> Settings
          </Link>
        </div>
      </div>

      {dbError && (
        <div className="p-4 rounded-xl border border-[#FB7185]/40 bg-[#FB7185]/10 text-[#FDA4AF] text-sm font-mono">
          Database unreachable. Check <Link href="/api/health" className="underline">/api/health</Link> for details.
        </div>
      )}

      {/* Bento Telemetry Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`spotlight-card p-5 sm:p-6 border ${stat.border}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">{stat.label}</p>
                <p className="text-3xl sm:text-4xl font-black font-grotesk text-white mt-2 tabular-nums">
                  {stat.value}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Launchers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {[
          { title: 'Edit Resume & Hero', desc: 'Update live identity, avatar & resume URL', href: '/admin/settings', icon: Settings },
          { title: 'Check DB Health', desc: 'Inspect live connection latency & row counts', href: '/api/health', icon: Activity },
          { title: 'Open Live Portfolio', desc: 'Preview your Solar Ember experience', href: '/', icon: ArrowUpRight },
        ].map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="spotlight-card p-5 flex items-center justify-between gap-3 group"
          >
            <div className="min-w-0">
              <div className="font-grotesk font-semibold text-sm text-white group-hover:text-[#FF8A33] transition-colors">
                {item.title}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5 truncate">{item.desc}</div>
            </div>
            <item.icon className="w-4 h-4 text-zinc-500 group-hover:text-[#FBBF24] shrink-0 transition-colors" />
          </Link>
        ))}
      </div>

      {/* Recent Messages */}
      <div className="spotlight-card p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white font-grotesk">Recent Transmissions</h2>
          <span className="text-[11px] font-mono text-zinc-500">{recentMessages.length} latest</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[540px]">
            <thead className="bg-white/[0.03] text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">Sender</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 rounded-r-lg">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {recentMessages.map((msg: any) => (
                <tr key={msg.id} className="hover:bg-white/[0.025] transition-colors">
                  <td className="px-4 py-3 font-medium text-white">{msg.name}</td>
                  <td className="px-4 py-3 text-zinc-400 truncate max-w-xs">{msg.subject}</td>
                  <td className="px-4 py-3 text-zinc-500 font-mono text-xs">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                        msg.read
                          ? 'bg-white/[0.07] text-zinc-300'
                          : 'bg-[#FF6B00]/15 text-[#FF8A33] border border-[#FF6B00]/30'
                      }`}
                    >
                      {msg.read ? 'Read' : 'New'}
                    </span>
                  </td>
                </tr>
              ))}
              {recentMessages.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-zinc-500 font-mono text-xs">
                    No transmissions received yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

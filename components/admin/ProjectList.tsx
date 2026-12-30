'use client'

import { useState } from 'react'
import { Plus, Edit2, Trash2, Search, Star, Loader2 } from 'lucide-react'
import { ProjectModal } from './ProjectModal'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { playClick } from '@/lib/sound'

interface ProjectListProps {
  initialProjects: any[]
}

export function ProjectList({ initialProjects }: ProjectListProps) {
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const filtered = initialProjects.filter((p) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      String(p.title || '').toLowerCase().includes(q) ||
      String(p.category || '').toLowerCase().includes(q)
    )
  })

  const handleEdit = (project: any) => {
    playClick()
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleAdd = () => {
    playClick()
    setSelectedProject(null)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project from the database?')) return
    setLoadingId(id)
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Project deleted & cache synced')
        router.refresh()
      } else {
        const d = await res.json().catch(() => ({}))
        toast.error(d.error || 'Delete failed')
      }
    } catch {
      toast.error('Delete failed')
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <div className="max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF8A33] mb-1">
            Project Lab
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white font-grotesk">
            Repository Manager
          </h1>
        </div>
        <button onClick={handleAdd} className="btn-neon btn-neon-primary !py-2.5 !px-5 !text-xs shrink-0">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects by title or category..."
          className="w-full bg-[#111113] border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF6B00] transition-colors"
        />
      </div>

      {/* Responsive Table */}
      <div className="spotlight-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[600px]">
            <thead className="bg-white/[0.03] text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Project</th>
                <th className="px-5 py-3.5">Badge</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((project: any) => {
                let tech: string[] = []
                try {
                  tech = typeof project.techStack === 'string' ? JSON.parse(project.techStack) : project.techStack || []
                } catch {
                  tech = []
                }
                return (
                  <tr key={project.id} className="hover:bg-white/[0.025] transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF6B00]/18 to-[#FBBF24]/10 border border-[#FF6B00]/25 flex items-center justify-center font-grotesk font-bold text-sm text-[#FBBF24] shrink-0">
                          {String(project.title || 'PR').slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-white group-hover:text-[#FF8A33] transition-colors truncate">
                            {project.title}
                          </h3>
                          <div className="flex items-center gap-1.5 flex-wrap mt-1">
                            {tech.slice(0, 3).map((t) => (
                              <span
                                key={t}
                                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-zinc-400"
                              >
                                {t}
                              </span>
                            ))}
                            {project.apkUrl && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FBBF24]/15 text-[#FCD34D]">
                                APK
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      {project.featured ? (
                        <span className="inline-flex items-center gap-1 py-1 px-2.5 rounded-full bg-[#FBBF24]/12 border border-[#FBBF24]/30 text-[#FCD34D] text-[11px] font-mono">
                          <Star className="w-3 h-3 fill-current" /> Flagship
                        </span>
                      ) : (
                        <span className="inline-flex py-1 px-2.5 rounded-full bg-white/[0.05] text-zinc-400 text-[11px] font-mono">
                          Standard
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className="uppercase text-[11px] font-mono tracking-widest text-[#FF8A33]">
                        {project.category}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          onClick={() => handleEdit(project)}
                          disabled={loadingId === project.id}
                          className="p-2 border border-white/10 rounded-xl text-zinc-300 hover:text-white hover:border-[#FF6B00]/50 transition-colors bg-[#0B0B0D]"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
                          disabled={loadingId === project.id}
                          className="p-2 border border-white/10 rounded-xl text-zinc-300 hover:text-[#FB7185] hover:border-[#FB7185]/40 hover:bg-[#FB7185]/10 transition-colors bg-[#0B0B0D] disabled:opacity-50"
                          title="Delete"
                        >
                          {loadingId === project.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-zinc-500 font-mono text-xs uppercase tracking-widest">
                    No matching projects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
      />
    </div>
  )
}

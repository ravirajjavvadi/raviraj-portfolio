'use client'

import { useState } from 'react'
import { Plus, Edit2, Trash2, ExternalLink, Github, FileCode2 } from 'lucide-react'
import { ProjectModal } from './ProjectModal'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface ProjectListProps {
  initialProjects: any[]
}

export function ProjectList({ initialProjects }: ProjectListProps) {
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleEdit = (project: any) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleAdd = () => {
    setSelectedProject(null)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return
    
    setLoadingId(id)
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        toast.success("Project deleted")
        router.refresh()
      } else {
        toast.error("Delete failed")
      }
    } catch (error) {
      toast.error("Delete failed")
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white font-grotesk">Project Repository</h1>
          <p className="text-sm text-text-muted mt-1">Manage, deploy, and organize your flagship projects.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="btn-neon btn-neon-primary py-2 px-4 text-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      <div className="bg-bg-card border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-white/5 text-text-muted font-mono text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {initialProjects.map((project: any) => (
                <tr key={project.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-bg border border-white/10 flex items-center justify-center font-grotesk font-bold text-lg text-neon-cyan/50 shadow-inner overflow-hidden relative">
                        {project.title.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white mb-1 group-hover:text-neon-cyan transition-colors">{project.title}</h3>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {(() => {
                            try {
                              const tech = typeof project.techStack === 'string' ? JSON.parse(project.techStack) : project.techStack
                              return tech.slice(0, 3).map((t: string) => (
                                <span key={t} className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded-sm bg-white/5 text-text-muted">
                                  {t}
                                </span>
                              ))
                            } catch (e) {
                              return null
                            }
                          })()}
                          {project.apkUrl && (
                            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded-sm bg-neon-purple/20 text-neon-purple border border-neon-purple/30">
                              APK
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {project.featured ? (
                      <span className="inline-flex py-1 px-2.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-xs">Featured</span>
                    ) : (
                      <span className="inline-flex py-1 px-2.5 rounded-full bg-white/5 border border-white/10 text-text-muted text-xs">Standard</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="uppercase text-[10px] font-mono tracking-widest text-text-secondary">{project.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <button 
                        onClick={() => handleEdit(project)}
                        disabled={loadingId === project.id}
                        className="p-2 border border-white/10 rounded-lg text-text-muted hover:text-white hover:border-white/30 transition-all bg-bg" 
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(project.id)}
                        disabled={loadingId === project.id}
                        className="p-2 border border-white/10 rounded-lg text-text-muted hover:text-red-400 hover:border-red-400/30 hover:bg-red-400/10 transition-all bg-bg disabled:opacity-50" 
                        title="Delete"
                      >
                        {loadingId === project.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {initialProjects.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-text-muted font-mono uppercase text-xs tracking-widest">
                    No projects found in the repository.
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

function Loader2({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/>
    </svg>
  )
}

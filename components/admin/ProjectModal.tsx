'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Upload, Loader2, Save, ExternalLink, Github, FileCode2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  project?: any // If provided, we are editing
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    longDesc: '',
    techStack: [] as string[],
    githubUrl: '',
    liveUrl: '',
    apkUrl: '',
    category: 'web',
    featured: false,
    status: 'live',
    order: 0,
  })

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        description: project.description || '',
        longDesc: project.longDesc || '',
        techStack: typeof project.techStack === 'string' ? JSON.parse(project.techStack) : project.techStack,
        githubUrl: project.githubUrl || '',
        liveUrl: project.liveUrl || '',
        apkUrl: project.apkUrl || '',
        category: project.category || 'web',
        featured: project.featured || false,
        status: project.status || 'live',
        order: project.order || 0,
      })
    } else {
      setFormData({
        title: '',
        description: '',
        longDesc: '',
        techStack: [],
        githubUrl: '',
        liveUrl: '',
        apkUrl: '',
        category: 'web',
        featured: false,
        status: 'live',
        order: 0,
      })
    }
  }, [project, isOpen])

  const handleUploadApk = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const uploadData = new FormData()
    uploadData.append('file', file)

    try {
      const res = await fetch('/api/admin/upload/apk', {
        method: 'POST',
        body: uploadData,
      })
      const data = await res.json()
      if (res.ok) {
        setFormData({ ...formData, apkUrl: data.url })
        toast.success("APK Uploaded successfully!")
      } else {
        toast.error(data.error || "Upload failed")
      }
    } catch (error) {
      toast.error("Upload failed")
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = project ? `/api/admin/projects/${project.id}` : '/api/admin/projects'
      const method = project ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        toast.success(project ? "Project updated!" : "Project created!")
        router.refresh()
        onClose()
      } else {
        const data = await res.json()
        toast.error(data.error || "Save failed")
      }
    } catch (error) {
      toast.error("Save failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl glass-card border border-white/10 rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-text-muted hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white font-grotesk">
                {project ? 'Edit Project' : 'New Project'}
              </h2>
              <p className="text-text-muted text-sm mt-1">{project ? project.title : 'Add your next masterpiece to the grid.'}</p>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider">Project Title</label>
                  <input 
                    required
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider">Short Description</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider">Long Description</label>
                  <textarea 
                    rows={5}
                    value={formData.longDesc}
                    onChange={e => setFormData({ ...formData, longDesc: e.target.value })}
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all resize-none"
                  />
                </div>
              </div>

              {/* Links & APK */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-text-muted uppercase tracking-wider">Category</label>
                    <select 
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all"
                    >
                      <option value="web">Web</option>
                      <option value="ai">AI</option>
                      <option value="mobile">Mobile</option>
                      <option value="game">Game</option>
                      <option value="startup">Startup</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-text-muted uppercase tracking-wider">Order</label>
                    <input 
                      type="number"
                      value={formData.order}
                      onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) })}
                      className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <Github className="w-3 h-3" /> GitHub URL
                  </label>
                  <input 
                    type="url"
                    value={formData.githubUrl}
                    onChange={e => setFormData({ ...formData, githubUrl: e.target.value })}
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <ExternalLink className="w-3 h-3" /> Live URL
                  </label>
                  <input 
                    type="url"
                    value={formData.liveUrl}
                    onChange={e => setFormData({ ...formData, liveUrl: e.target.value })}
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <FileCode2 className="w-3 h-3" /> APK Path/URL
                  </label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={formData.apkUrl}
                      onChange={e => setFormData({ ...formData, apkUrl: e.target.value })}
                      className="flex-grow bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all"
                      placeholder="Paste a cloud link (G-Drive, GitHub) or upload"
                    />
                    <div className="absolute -bottom-5 left-1 text-[10px] text-text-muted font-mono">
                      Tip: Use a stable cloud link for large APK files (Vercel Limit)
                    </div>
                    <label className="cursor-pointer bg-white/5 border border-white/10 rounded-xl px-4 flex items-center justify-center hover:bg-white/10 transition-colors">
                      <input 
                        type="file" 
                        className="hidden" 
                        accept=".apk"
                        onChange={handleUploadApk}
                      />
                      {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4 text-neon-cyan" />}
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div 
                      onClick={() => setFormData({ ...formData, featured: !formData.featured })}
                      className={`w-10 h-6 rounded-full transition-all relative ${formData.featured ? 'bg-neon-cyan' : 'bg-white/10'}`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-all ${formData.featured ? 'translate-x-4' : 'translate-x-0'}`} />
                    </div>
                    <span className="text-xs font-mono text-text-muted group-hover:text-white uppercase transition-colors">Featured Project</span>
                  </label>
                </div>
              </div>

              <div className="md:col-span-2 pt-6">
                <button
                  type="submit"
                  disabled={loading || uploading}
                  className="w-full btn-neon btn-neon-primary justify-center py-4 text-sm font-bold flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Project Changes</>}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

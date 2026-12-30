'use client'

import { useState, useRef, useEffect } from 'react'
import { Camera, Upload, CheckCircle2, Loader2, Save, LayoutTemplate, Type, Image as ImageIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import Image from 'next/image'
import Cropper from 'react-easy-crop'
import { getCroppedImg } from '@/lib/cropImage'

export default function SettingsPage() {
  const [profileImage, setProfileImage] = useState('/profile.jpg')
  const [uploading, setUploading] = useState(false)
  const [loadingConfig, setLoadingConfig] = useState(true)
  
  // New config states
  const [configType, setConfigType] = useState('TEXT')
  const [configText, setConfigText] = useState('RR')
  const [configTheme, setConfigTheme] = useState('neon-cyan')

  const [cropImageSrc, setCropImageSrc] = useState<string | null>(null)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const resumeInputRef = useRef<HTMLInputElement>(null)
  const [displayName, setDisplayName] = useState('Javvadi Ravi Raj')
  const [role, setRole] = useState('AI-Powered Full Stack Developer')
  const [tagline, setTagline] = useState("I don't just write code — I engineer intelligent solutions that define the future.")
  const [resumeUrl, setResumeUrl] = useState('/resume.jpg')

  useEffect(() => {
    const fetchConfigs = async () => {
      try {
        const [heroRes, resumeRes, identityRes] = await Promise.all([
          fetch('/api/config?key=hero_profile').then((r) => (r.ok ? r.json() : null)),
          fetch('/api/config?key=resume_url').then((r) => (r.ok ? r.json() : null)),
          fetch('/api/config?key=site_identity').then((r) => (r.ok ? r.json() : null)),
        ])

        if (heroRes && typeof heroRes === 'object') {
          setConfigType(heroRes.type || 'TEXT')
          setConfigText(heroRes.text || 'RR')
          setConfigTheme(heroRes.theme || 'neon-cyan')
          if (heroRes.imageUrl) setProfileImage(heroRes.imageUrl)
        }

        if (typeof resumeRes === 'string' && resumeRes.trim()) {
          setResumeUrl(resumeRes)
        }

        if (identityRes && typeof identityRes === 'object') {
          if (identityRes.name) setDisplayName(identityRes.name)
          if (identityRes.role) setRole(identityRes.role)
          if (identityRes.tagline) setTagline(identityRes.tagline)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoadingConfig(false)
      }
    }

    fetchConfigs()
  }, [])

  const handleImageClick = () => {
    fileInputRef.current?.click()
  }

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      setCropImageSrc(e.target?.result as string)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
    reader.readAsDataURL(file)
  }

  const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    const uploadPromise = fetch('/api/admin/upload/resume', {
      method: 'POST',
      body: formData,
    }).then(async res => {
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Upload failed')
      setResumeUrl(data.url)
      return data
    })

    toast.promise(uploadPromise, {
      loading: 'Uploading resume...',
      success: 'Resume uploaded successfully!',
      error: (err) => `Upload failed: ${err.message}`
    })
  }

  const handleSaveCrop = async () => {
    if (!cropImageSrc || !croppedAreaPixels) return
    try {
      setUploading(true)
      const croppedImage = await getCroppedImg(cropImageSrc, croppedAreaPixels)
      const blob = await fetch(croppedImage).then((r) => r.blob())
      const formData = new FormData()
      formData.append('file', blob, 'avatar.jpg')

      const res = await fetch('/api/admin/upload/avatar', {
        method: 'POST',
        body: formData,
      })

      if (res.ok) {
        const data = await res.json()
        setProfileImage(data.url)
        toast.success('Avatar uploaded to cloud and applied!')
      } else {
        const err = await res.json().catch(() => ({}))
        setProfileImage(croppedImage)
        toast.error(err.error || 'Cloud upload unavailable — preview applied locally')
      }
      setCropImageSrc(null)
    } catch (e) {
      console.error(e)
      toast.error('Failed to crop image')
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()

    const savePromise = Promise.all([
      fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: 'hero_profile',
          value: {
            type: configType,
            text: configText,
            theme: configTheme,
            imageUrl: profileImage.startsWith('data:') ? undefined : profileImage,
          },
        }),
      }),
      fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: 'resume_url',
          value: resumeUrl.trim(),
        }),
      }),
      fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: 'site_identity',
          value: {
            name: displayName.trim(),
            role: role.trim(),
            tagline: tagline.trim(),
          },
        }),
      }),
    ]).then(async (responses) => {
      for (const res of responses) {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}))
          throw new Error(data.error || 'Failed to save settings')
        }
      }
    })

    toast.promise(savePromise, {
      loading: 'Saving configuration...',
      success: 'Settings saved & synced!',
      error: (err) => err.message || 'Failed to save settings.',
    })
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white font-grotesk">System Configuration</h1>
      </div>

      {cropImageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-bg-card border border-white/10 rounded-2xl p-6 w-full max-w-md">
            <h3 className="font-grotesk text-xl text-white mb-4">Crop Avatar</h3>
            <div className="relative w-full h-80 bg-black rounded-xl overflow-hidden mb-6">
              <Cropper
                image={cropImageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            <div className="space-y-4">
              <input
                type="range"
                value={zoom}
                min={1}
                max={3}
                step={0.1}
                aria-labelledby="Zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-neon-cyan"
              />
              <div className="flex gap-4">
                <button 
                  onClick={() => setCropImageSrc(null)}
                  className="flex-1 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveCrop}
                  className="flex-1 py-2 rounded-lg bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/30 transition-colors"
                >
                  Save Crop
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Col: Profile Photo (Instagram Style) */}
        <div className="col-span-1">
          <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col items-center">
            <h3 className="font-mono text-sm text-text-muted mb-6 w-full uppercase tracking-widest text-center">Avatar</h3>
            
            <div className="relative group cursor-pointer mb-6" onClick={handleImageClick}>
              <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-neon-cyan/50 shadow-neon-cyan relative">
                {uploading ? (
                  <div className="absolute inset-0 bg-bg/80 flex items-center justify-center z-20">
                    <Loader2 className="w-8 h-8 text-neon-cyan animate-spin" />
                  </div>
                ) : null}
                
                {/* Overlay on hover (IG Style) */}
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <Camera className="w-8 h-8 text-white mb-1" />
                  <span className="text-xs font-medium text-white">Change</span>
                </div>
                
                <Image 
                  src={profileImage} 
                  alt="Profile" 
                  fill 
                  className="object-cover"
                />
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
            
            <p className="text-xs text-text-muted text-center leading-relaxed">
              Click the avatar to upload a new image. Must be JPG, PNG, or WebP. Max size: 2MB.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col mt-6">
            <h3 className="font-mono text-sm text-text-muted mb-6 w-full uppercase tracking-widest text-center">Hero Display Widget</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono text-text-muted mb-2 block">Display Mode</label>
                <div className="flex gap-2 p-1 bg-bg/50 rounded-lg border border-white/5">
                  <button 
                    type="button"
                    onClick={() => setConfigType('TEXT')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm transition-all ${configType === 'TEXT' ? 'bg-neon-cyan/20 text-neon-cyan' : 'text-text-muted hover:text-white'}`}
                  >
                    <Type className="w-4 h-4" /> Text
                  </button>
                  <button 
                    type="button"
                    onClick={() => setConfigType('IMAGE')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm transition-all ${configType === 'IMAGE' ? 'bg-neon-purple/20 text-neon-purple' : 'text-text-muted hover:text-white'}`}
                  >
                    <ImageIcon className="w-4 h-4" /> Image
                  </button>
                </div>
              </div>

              {configType === 'TEXT' && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-text-muted">Display Text</label>
                    <input 
                      type="text" 
                      value={configText} 
                      onChange={(e) => setConfigText(e.target.value.toUpperCase())}
                      maxLength={4}
                      className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-center text-sm font-bold tracking-widest text-white focus:outline-none focus:border-neon-cyan transition-colors" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-text-muted">Style Theme</label>
                    <select 
                      value={configTheme}
                      onChange={(e) => setConfigTheme(e.target.value)}
                      className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors"
                    >
                      <option value="neon-cyan">Neon Cyan Glow</option>
                      <option value="neon-purple">Electric Purple</option>
                      <option value="golden">Golden Prestige</option>
                      <option value="cyber-glitch">Cyberpunk Glitch</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Col: Personal Info & Resume */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <form className="glass-card p-8 rounded-2xl border border-white/5 space-y-6" onSubmit={handleSave}>
            <h3 className="font-mono text-sm text-text-muted mb-6 uppercase tracking-widest border-b border-white/10 pb-4">Identity File</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono text-text-muted">Display Name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-text-muted">Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-text-muted">Hero Tagline</label>
              <textarea
                rows={2}
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-text-muted">CV / Resume Link (Google Drive / Cloud)</label>
              <input 
                type="text" 
                value={resumeUrl}
                onChange={(e) => setResumeUrl(e.target.value)}
                placeholder="https://drive.google.com/file/d/... or /resume.jpg"
                className="w-full bg-bg/50 border border-white/10 rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors" 
              />
              <p className="text-[10px] text-text-muted font-mono mt-1">
                Tip: Paste a stable cloud link (like Google Drive) since direct file uploads are restricted on Vercel.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button type="submit" className="btn-neon btn-neon-primary py-2 px-6 text-sm flex items-center gap-2">
                <Save className="w-4 h-4" /> Save Configuration
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}

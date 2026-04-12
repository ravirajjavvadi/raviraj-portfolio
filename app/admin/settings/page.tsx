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
  const [resumeUrl, setResumeUrl] = useState('/resume.pdf')

  useEffect(() => {
    // Fetch multiple configs
    const fetchConfigs = async () => {
      try {
        const [heroRes, resumeRes] = await Promise.all([
          fetch('/api/config?key=hero_profile').then(r => r.json()),
          fetch('/api/config?key=resume_url').then(r => r.json())
        ])

        if (heroRes) {
          setConfigType(heroRes.type || 'TEXT')
          setConfigText(heroRes.text || 'RR')
          setConfigTheme(heroRes.theme || 'neon-cyan')
          if (heroRes.imageUrl) setProfileImage(heroRes.imageUrl)
        }
        
        if (resumeRes) {
          setResumeUrl(resumeRes)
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
      setProfileImage(croppedImage)
      setCropImageSrc(null)
      setUploading(false)
      toast.success("Profile photo cropped and applied!")
    } catch (e) {
      console.error(e)
      toast.error("Failed to crop image")
      setUploading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Save to SiteConfig API
    const savePromise = fetch('/api/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        key: 'hero_profile',
        value: {
          type: configType,
          text: configText,
          theme: configTheme,
          imageUrl: profileImage
        }
      })
    })

    toast.promise(savePromise, {
      loading: 'Saving configuration...',
      success: 'Hero Profile & Settings saved successfully!',
      error: 'Failed to save settings.'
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
                <input type="text" defaultValue="Javvadi Ravi Raj" className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-text-muted">Role</label>
                <input type="text" defaultValue="AI-Powered Full Stack Developer" className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-text-muted">Hero Tagline</label>
              <textarea rows={2} defaultValue="I don't just write code — I engineer intelligent solutions that define the future." className="w-full bg-bg/50 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-neon-cyan transition-colors resize-none" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-text-muted">CV / Resume Upload (PDF)</label>
              <div 
                onClick={() => resumeInputRef.current?.click()}
                className="border-2 border-dashed border-white/10 rounded-xl p-6 flex flex-col items-center justify-center hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Upload className="w-6 h-6 text-text-muted mb-2 group-hover:text-neon-cyan transition-colors" />
                <p className="text-sm text-white font-medium group-hover:text-neon-cyan transition-colors">Click to upload resume</p>
                <p className="text-[10px] font-mono text-text-muted mt-1 uppercase tracking-tight">
                  Currently active: <span className="text-neon-purple">
                    {typeof resumeUrl === 'string' ? resumeUrl.split('/').pop() : 'resume.pdf'}
                  </span>
                </p>
                <input 
                  type="file" 
                  ref={resumeInputRef} 
                  onChange={handleResumeUpload} 
                  accept=".pdf" 
                  className="hidden" 
                />
              </div>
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

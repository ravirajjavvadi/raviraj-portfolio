import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/db'
import { PROJECTS_DATA, PERSONAL_INFO } from '@/constants/data'
import { safeParseJson } from '@/lib/validators'

export const CACHE_TAGS = {
  projects: 'projects',
  siteConfig: 'site-config',
} as const

export interface HeroProfileData {
  type: string
  text: string
  theme: string
  imageUrl?: string
}

export interface SiteIdentityData {
  name: string
  role: string
  tagline: string
}

export const DEFAULT_HERO_PROFILE: HeroProfileData = {
  type: 'TEXT',
  text: 'RR',
  theme: 'neon-cyan',
}

export const DEFAULT_IDENTITY: SiteIdentityData = {
  name: PERSONAL_INFO.name,
  role: PERSONAL_INFO.roles[0],
  tagline: PERSONAL_INFO.tagline,
}

export const getPublicHomeData = unstable_cache(
  async () => {
    let heroProfile: HeroProfileData = DEFAULT_HERO_PROFILE
    let resumeUrl = '/resume.jpg'
    let projects: any[] = PROJECTS_DATA
    let dbConnected = false

    try {
      const [configRes, projs, resumeConfig] = await Promise.all([
        prisma.siteConfig.findUnique({ where: { key: 'hero_profile' } }),
        prisma.project.findMany({ orderBy: { order: 'asc' } }),
        prisma.siteConfig.findUnique({ where: { key: 'resume_url' } }),
      ])

      dbConnected = true

      if (configRes?.value) {
        const parsed = safeParseJson<HeroProfileData>(configRes.value, DEFAULT_HERO_PROFILE)
        if (parsed && typeof parsed === 'object') {
          heroProfile = { ...DEFAULT_HERO_PROFILE, ...parsed }
        }
      }

      if (resumeConfig?.value) {
        const parsedResume = safeParseJson<string>(resumeConfig.value, '/resume.jpg')
        if (typeof parsedResume === 'string' && parsedResume.trim()) {
          resumeUrl = parsedResume.trim()
        }
      }

      if (projs.length > 0) {
        projects = projs
      }
    } catch (err) {
      console.error('[data] Failed to load home data from DB, using fallbacks:', err)
    }

    return { heroProfile, resumeUrl, projects, dbConnected }
  },
  ['public-home-data'],
  {
    revalidate: 60,
    tags: [CACHE_TAGS.projects, CACHE_TAGS.siteConfig],
  }
)

export const getResumeUrl = unstable_cache(
  async (): Promise<string> => {
    try {
      const resumeConfig = await prisma.siteConfig.findUnique({
        where: { key: 'resume_url' },
      })
      if (resumeConfig?.value) {
        const parsed = safeParseJson<string>(resumeConfig.value, '/resume.jpg')
        if (typeof parsed === 'string' && parsed.trim()) {
          return parsed.trim()
        }
      }
    } catch (err) {
      console.error('[data] Failed to load resume URL from DB:', err)
    }
    return '/resume.jpg'
  },
  ['public-resume-url'],
  {
    revalidate: 60,
    tags: [CACHE_TAGS.siteConfig],
  }
)

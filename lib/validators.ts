import { z } from 'zod'

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function safeParseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (raw == null) return fallback
  try {
    let parsed: any = JSON.parse(raw)
    if (typeof parsed === 'string') {
      const trimmed = parsed.trim()
      if (
        (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
        (trimmed.startsWith('[') && trimmed.endsWith(']')) ||
        (trimmed.startsWith('"') && trimmed.endsWith('"'))
      ) {
        try {
          parsed = JSON.parse(trimmed)
        } catch {
          // keep single-parsed string
        }
      }
    }
    return parsed as T
  } catch {
    if (typeof fallback === 'string') {
      let clean = raw
      if (clean.startsWith('"') && clean.endsWith('"')) {
        clean = clean.slice(1, -1)
      }
      return clean as unknown as T
    }
    return fallback
  }
}

export function normalizeStringArray(input: unknown): string[] {
  if (Array.isArray(input)) {
    return input.map((v) => String(v).trim()).filter(Boolean)
  }
  if (typeof input === 'string') {
    const trimmed = input.trim()
    if (!trimmed) return []
    try {
      const parsed = JSON.parse(trimmed)
      if (Array.isArray(parsed)) {
        return parsed.map((v) => String(v).trim()).filter(Boolean)
      }
    } catch {
      return trimmed
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
    }
  }
  return []
}

export const projectSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(120),
  slug: z.string().trim().optional(),
  description: z.string().trim().min(1, 'Description is required').max(500),
  longDesc: z.string().max(5000).optional().default(''),
  techStack: z.union([z.array(z.string()), z.string()]).optional().default([]),
  images: z.union([z.array(z.string()), z.string()]).optional().default([]),
  githubUrl: z.string().trim().max(500).optional().default(''),
  liveUrl: z.string().trim().max(500).optional().default(''),
  apkUrl: z.string().trim().max(500).optional().default(''),
  category: z.string().trim().min(1).max(40).optional().default('web'),
  featured: z.boolean().optional().default(false),
  status: z.string().trim().min(1).max(30).optional().default('live'),
  order: z.coerce.number().int().min(0).max(9999).optional().default(0),
})

export const messageSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().email('Valid email is required').max(200),
  subject: z.string().trim().min(1, 'Subject is required').max(200),
  message: z.string().trim().min(1, 'Message is required').max(5000),
})

export const messagePatchSchema = z.object({
  id: z.string().trim().min(1),
  read: z.boolean().optional(),
  replied: z.boolean().optional(),
})

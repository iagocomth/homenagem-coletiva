import { v4 as uuidv4 } from 'uuid'

export function generateInviteToken(): string {
  return uuidv4().replace(/-/g, '')
}

export function generatePublicId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let result = ''
  for (let i = 0; i < 8; i++) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }
  return result
}

export function generateSlug(honoree_name: string, publicId: string): string {
  const normalized = honoree_name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
  return `${normalized}-${publicId.toLowerCase()}`
}

import type { User } from '@supabase/supabase-js'
import { createClient } from '@supabase/supabase-js'
import type { VercelRequest, VercelResponse } from '@vercel/node'

function clean(value: string | undefined): string {
  if (!value) return ''
  return value.split(/\s+#/)[0]?.trim() ?? ''
}

export function bearerToken(req: VercelRequest): string | null {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) return null
  const token = header.slice(7).trim()
  return token || null
}

export async function requireAdminUser(
  req: VercelRequest,
  res: VercelResponse,
): Promise<User | null> {
  const token = bearerToken(req)
  if (!token) {
    res.status(401).json({ error: 'Unauthorized' })
    return null
  }

  const url = clean(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL)
  const anonKey = clean(process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY)
  if (!url || !anonKey) {
    res.status(503).json({ error: 'Auth not configured on server' })
    return null
  }

  const authClient = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data, error } = await authClient.auth.getUser(token)
  if (error || !data.user) {
    res.status(401).json({ error: 'Unauthorized' })
    return null
  }

  const allowlist = process.env.ADMIN_EMAILS?.split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
  if (allowlist?.length) {
    const email = data.user.email?.toLowerCase() ?? ''
    if (!allowlist.includes(email)) {
      res.status(403).json({ error: 'Forbidden' })
      return null
    }
  }

  return data.user
}

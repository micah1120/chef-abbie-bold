import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

import { config as loadEnvFile } from 'dotenv'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let triedLocalEnvFiles = false

function ensureLocalEnvFiles() {
  if (triedLocalEnvFiles || process.env.VERCEL_ENV === 'production') return
  triedLocalEnvFiles = true
  if (process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) return

  const root = process.cwd()
  for (const name of ['.env.development.local', '.env.local', '.env']) {
    const path = resolve(root, name)
    if (existsSync(path)) loadEnvFile({ path, override: false })
  }
}

function cleanEnv(value: string | undefined): string {
  if (!value) return ''
  return value.split(/\s+#/)[0]?.trim() ?? ''
}

export function getSupabaseAdmin(): SupabaseClient | null {
  ensureLocalEnvFiles()

  const url = cleanEnv(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '')
  const key = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY)
  if (!url || !key) return null
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export function isBackendConfigured() {
  return getSupabaseAdmin() !== null
}

export function getSupabaseForUser(accessToken: string): SupabaseClient | null {
  const url = cleanEnv(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '')
  const key = cleanEnv(process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '')
  if (!url || !key || !accessToken) return null
  return createClient(url, key, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

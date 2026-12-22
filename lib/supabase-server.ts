import { createClient } from '@supabase/supabase-js'

export function createSupabaseServerClient(admin = false) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = admin ? process.env.SUPABASE_SECRET_KEY : process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) throw new Error('Supabase environment variables are missing.')
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

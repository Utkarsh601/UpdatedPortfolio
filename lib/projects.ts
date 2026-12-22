import { createSupabaseServerClient } from './supabase-server'

export async function publishedProjects() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return []
  const { data } = await createSupabaseServerClient().from('projects').select('slug,title,summary').eq('published', true).order('updated_at', { ascending: false })
  return data ?? []
}

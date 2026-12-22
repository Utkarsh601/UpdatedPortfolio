import { notFound } from 'next/navigation'
import { createSupabaseServerClient } from '../../../lib/supabase-server'
import ProjectDetails from '../ProjectDetails'

export const dynamic = 'force-dynamic'

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) notFound()
  const { data } = await createSupabaseServerClient().from('projects').select('*').eq('slug', slug).eq('published', true).maybeSingle()
  if (!data) notFound()
  return <article><ProjectDetails project={data} /></article>
}

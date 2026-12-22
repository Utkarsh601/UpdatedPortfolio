import Link from 'next/link'
import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { adminCookieName, isAdminTokenValid } from '../../../../lib/admin-auth'
import { createSupabaseServerClient } from '../../../../lib/supabase-server'
import ProjectDetails from '../../../projects/ProjectDetails'

export const metadata = { robots: { index: false, follow: false } }

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const store = await cookies()
  if (!isAdminTokenValid(store.get(adminCookieName)?.value, process.env.ADMIN_PASSWORD)) redirect('/admin/login')
  if (!process.env.SUPABASE_SECRET_KEY) notFound()
  const { id } = await params
  const { data } = await createSupabaseServerClient(true).from('projects').select('*').eq('id', id).maybeSingle()
  if (!data) notFound()
  return <article className="project-preview">
    <div className="preview-toolbar">
      <Link href="/admin">← Back to dashboard</Link>
      <span className="admin-project-badge" data-published={data.published}>{data.published ? 'Published' : 'Private draft'}</span>
    </div>
    <ProjectDetails project={data} />
  </article>
}

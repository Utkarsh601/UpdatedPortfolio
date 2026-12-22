import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { adminCookieName, isAdminTokenValid } from '../../lib/admin-auth'
import LogoutButton from './LogoutButton'
import ProjectsPanel from './ProjectsPanel'

export const dynamic = 'force-dynamic'

export default async function Admin() {
  const cookieStore = await cookies()
  const authenticated = isAdminTokenValid(cookieStore.get(adminCookieName)?.value, process.env.ADMIN_PASSWORD)
  if (!authenticated) redirect('/admin/login')

  return <main className="admin-page"><div className="admin-toolbar"><div><small>Private dashboard</small><h1>Portfolio admin<span>.</span></h1></div><LogoutButton /></div>
    <div className="admin-cards">
      <article><small>Projects</small><strong>1</strong><p>Notizen is currently listed.</p><span>Content editing is the next dashboard phase.</span></article>
      <article><small>Experience</small><strong>2</strong><p>Qualtech and Telaverge are published.</p><span>Experience currently lives in reviewed source content.</span></article>
      <article><small>Messages</small><strong>API</strong><p>Contact delivery is connected through Resend when configured.</p><span>Messages are delivered to the configured email.</span></article>
    </div>
    <ProjectsPanel />
  </main>
}

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { adminCookieName, isAdminTokenValid } from '../../../../lib/admin-auth'
import { createSupabaseServerClient } from '../../../../lib/supabase-server'

async function authorized() {
  const store = await cookies()
  return isAdminTokenValid(store.get(adminCookieName)?.value, process.env.ADMIN_PASSWORD)
}

export async function GET() {
  if (!await authorized()) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  if (!process.env.SUPABASE_SECRET_KEY) return unavailable()
  const { data: projects, error } = await createSupabaseServerClient(true).from('projects').select('*').order('updated_at', { ascending: false })
  if (error) return unavailable()
  return NextResponse.json({ projects })
}

function unavailable() {
  return NextResponse.json({ error: 'Project storage is unavailable. Check the Supabase server key and schema.' }, { status: 503 })
}

async function save(request: Request, editing: boolean) {
  if (!await authorized()) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  const input: unknown = await request.json().catch(() => null)
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return NextResponse.json({ error: 'Invalid project data.' }, { status: 400 })
  }
  const body = input as Record<string, unknown>
  if (editing && typeof body.id !== 'string') {
    return NextResponse.json({ error: 'Invalid project data.' }, { status: 400 })
  }
  const slug = typeof body.slug === 'string' ? body.slug.trim() : ''
  const title = typeof body.title === 'string' ? body.title.trim() : ''
  const summary = typeof body.summary === 'string' ? body.summary.trim() : ''
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  const technologies = Array.isArray(body.technologies) ? body.technologies.filter((item): item is string => typeof item === 'string') : []

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !title || !summary || !description || technologies.length === 0) {
    return NextResponse.json({ error: 'Provide a valid slug, title, summary, description and technology list.' }, { status: 400 })
  }

  if (['notizen', 'portfolio'].includes(slug)) return NextResponse.json({ error: 'Choose a different slug. This one is reserved.' }, { status: 400 })
  const links = [body.repositoryUrl, body.demoUrl].map(value => typeof value === 'string' ? value.trim() : '')
  if (links.some(value => value && !['http:', 'https:'].includes(URL.parse(value)?.protocol ?? ''))) {
    return NextResponse.json({ error: 'Use full HTTP or HTTPS links.' }, { status: 400 })
  }
  if (!process.env.SUPABASE_SECRET_KEY) return unavailable()
  const table = createSupabaseServerClient(true).from('projects')
  const data = { slug, title, summary, description, technologies, repository_url: links[0] || null, demo_url: links[1] || null, published: body.published === true, updated_at: new Date().toISOString() }
  const query = editing ? table.update(data).eq('id', body.id) : table.insert(data)
  const { data: project, error } = await query.select().maybeSingle()
  if (error?.code === '23505') return NextResponse.json({ error: 'That slug is already in use.' }, { status: 409 })
  if (error) return unavailable()
  if (!project) return NextResponse.json({ error: 'Project not found.' }, { status: 404 })
  return NextResponse.json({ project }, { status: editing ? 200 : 201 })
}

export async function POST(request: Request) { return save(request, false) }
export async function PATCH(request: Request) { return save(request, true) }

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { adminCookieName, isAdminTokenValid } from '../../../../lib/admin-auth'
import { prisma } from '../../../../lib/prisma'

async function authorized() {
  const store = await cookies()
  return isAdminTokenValid(store.get(adminCookieName)?.value, process.env.ADMIN_PASSWORD)
}

export async function GET() {
  if (!await authorized()) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  const projects = await prisma.project.findMany({ orderBy: { updatedAt: 'desc' } })
  return NextResponse.json({ projects })
}

export async function POST(request: Request) {
  if (!await authorized()) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  const body = await request.json() as Record<string, unknown>
  const slug = typeof body.slug === 'string' ? body.slug.trim() : ''
  const title = typeof body.title === 'string' ? body.title.trim() : ''
  const summary = typeof body.summary === 'string' ? body.summary.trim() : ''
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  const technologies = Array.isArray(body.technologies) ? body.technologies.filter((item): item is string => typeof item === 'string') : []

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !title || !summary || !description || technologies.length === 0) {
    return NextResponse.json({ error: 'Provide a valid slug, title, summary, description and technology list.' }, { status: 400 })
  }

  const project = await prisma.project.create({ data: { slug, title, summary, description, technologies, repositoryUrl: typeof body.repositoryUrl === 'string' ? body.repositoryUrl : null, demoUrl: typeof body.demoUrl === 'string' ? body.demoUrl : null, published: body.published === true } })
  return NextResponse.json({ project }, { status: 201 })
}

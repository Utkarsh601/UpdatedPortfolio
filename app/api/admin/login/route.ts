import { NextResponse } from 'next/server'
import { adminCookieName, createAdminToken, passwordMatches } from '../../../../lib/admin-auth'

export async function POST(request: Request) {
  let payload: { password?: unknown }
  try {
    payload = await request.json() as { password?: unknown }
  } catch {
    return NextResponse.json({ error: 'Enter your admin password.' }, { status: 400 })
  }

  const password = typeof payload.password === 'string' ? payload.password : ''
  const expected = process.env.ADMIN_PASSWORD
  if (!expected || !passwordMatches(password, expected)) {
    return NextResponse.json({ error: 'The password is incorrect.' }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set(adminCookieName, createAdminToken(password), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 8,
    path: '/',
  })
  return response
}

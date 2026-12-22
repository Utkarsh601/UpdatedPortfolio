import { NextResponse } from 'next/server'

type ContactPayload = {
  name?: unknown
  email?: unknown
  message?: unknown
  website?: unknown
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let payload: ContactPayload

  try {
    payload = await request.json() as ContactPayload
  } catch {
    return NextResponse.json({ error: 'Send a valid JSON request.' }, { status: 400 })
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''

  if (typeof payload.website === 'string' && payload.website.trim()) {
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  }

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: 'Enter a name between 2 and 80 characters.' }, { status: 400 })
  }

  if (!emailPattern.test(email) || email.length > 160) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json({ error: 'Enter a message between 10 and 3000 characters.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const recipient = process.env.CONTACT_TO_EMAIL

  if (!apiKey || !recipient) {
    return NextResponse.json({ error: 'Contact delivery is not configured yet.' }, { status: 503 })
  }

  const delivery = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio contact <onboarding@resend.dev>',
      to: [recipient],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom: ${name}\nEmail: ${email}`
    })
  })

  if (!delivery.ok) {
    return NextResponse.json({ error: 'The message could not be delivered. Try email instead.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}

'use client'

import { FormEvent, useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setError('')
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
    const result = await response.json() as { error?: string }
    if (!response.ok) {
      setError(result.error ?? 'The message could not be sent.')
      setStatus('error')
      return
    }
    form.reset()
    setStatus('sent')
  }

  return <form className="contact-form" onSubmit={submit}>
    <label>Name<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
    <label>Email<input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
    <label>Message<textarea name="message" required minLength={10} maxLength={3000} rows={6} /></label>
    <label className="website-field" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button className="action" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message →'}</button>
    <p className="form-status" role="status">{status === 'sent' ? 'Message sent. Thank you for reaching out.' : status === 'error' ? error : 'I usually reply by email.'}</p>
  </form>
}

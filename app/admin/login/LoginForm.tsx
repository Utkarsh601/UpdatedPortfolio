'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    const password = new FormData(event.currentTarget).get('password')
    const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
    const result = await response.json() as { error?: string }
    if (!response.ok) {
      setError(result.error ?? 'Unable to sign in.')
      setLoading(false)
      return
    }
    router.push('/admin')
    router.refresh()
  }

  return <form className="admin-form" onSubmit={submit}>
    <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
    <button className="action" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in →'}</button>
    <p className="form-status" role="alert">{error}</p>
  </form>
}

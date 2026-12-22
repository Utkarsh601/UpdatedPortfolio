import { createHmac, timingSafeEqual } from 'node:crypto'

export const adminCookieName = 'portfolio_admin'

function signature(value: string, secret: string) {
  return createHmac('sha256', secret).update(value).digest('hex')
}

export function passwordMatches(password: string, expected: string) {
  const actual = Buffer.from(password)
  const target = Buffer.from(expected)
  return actual.length === target.length && timingSafeEqual(actual, target)
}

export function createAdminToken(password: string) {
  const expires = String(Date.now() + 8 * 60 * 60 * 1000)
  return `${expires}.${signature(expires, password)}`
}

export function isAdminTokenValid(token: string | undefined, password: string | undefined) {
  if (!token || !password) return false
  const [expires, mac, extra] = token.split('.')
  if (extra !== undefined || !/^\d{13}$/.test(expires) || Number(expires) <= Date.now() || !mac) return false
  return passwordMatches(mac, signature(expires, password))
}

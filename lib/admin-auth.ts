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
  return `${password}.${signature(password, password)}`
}

export function isAdminTokenValid(token: string | undefined, password: string | undefined) {
  if (!token || !password) return false
  const expected = createAdminToken(password)
  const actual = Buffer.from(token)
  const target = Buffer.from(expected)
  return actual.length === target.length && timingSafeEqual(actual, target)
}

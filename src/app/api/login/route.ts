import { NextResponse } from 'next/server'
import { createHash, timingSafeEqual } from 'crypto'
import { sign } from '../../../lib/auth'
const h = (s: string) => createHash('sha256').update(s).digest()
export async function POST(req: Request) {
  const { password = '' } = await req.json().catch(() => ({}))
  const pw = process.env.ADMIN_PASSWORD
  if (!pw || !timingSafeEqual(h(String(password)), h(pw))) return NextResponse.json({ ok: false }, { status: 401 })
  const res = NextResponse.json({ ok: true })
  res.cookies.set('bg_admin', await sign(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 604800 })
  return res
}

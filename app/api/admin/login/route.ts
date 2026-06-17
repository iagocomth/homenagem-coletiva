import { NextRequest, NextResponse } from 'next/server'
import { getAdminPassword, setAdminSession } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json()

    if (!password || password !== getAdminPassword()) {
      return NextResponse.json({ error: 'Senha incorreta' }, { status: 401 })
    }

    await setAdminSession()
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[POST /api/admin/login]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

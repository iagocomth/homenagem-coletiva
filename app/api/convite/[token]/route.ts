import { NextRequest, NextResponse } from 'next/server'
import { getOrderByToken } from '@/lib/db'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params
    const order = await getOrderByToken(token)

    if (!order) {
      return NextResponse.json({ error: 'Token inválido' }, { status: 404 })
    }

    // Only expose what the contributor needs to see
    return NextResponse.json({
      order: {
        honoree_name: order.honoree_name,
        relationship: order.relationship,
        occasion: order.occasion,
      },
    })
  } catch (err) {
    console.error('[GET /api/convite/[token]]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

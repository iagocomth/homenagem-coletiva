import { NextRequest, NextResponse } from 'next/server'
import { getOrderById } from '@/lib/db'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  try {
    const { orderId } = await params
    const order = await getOrderById(orderId)
    if (!order) {
      return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 })
    }
    // Never expose sensitive fields to public endpoints
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { invite_token: _token, ...safeOrder } = order
    return NextResponse.json({ order: safeOrder })
  } catch (err) {
    console.error('[GET /api/orders/[orderId]]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { updateOrderPaymentStatus, getOrderById } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { orderId } = await req.json()
    if (!orderId) {
      return NextResponse.json({ error: 'orderId obrigatório' }, { status: 400 })
    }

    const order = await getOrderById(orderId)
    if (!order) {
      return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 })
    }

    await updateOrderPaymentStatus(orderId, 'awaiting_manual_confirmation')

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[POST /api/payments/confirm]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

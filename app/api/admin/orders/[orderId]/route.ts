import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/auth'
import { getOrderById, getContributionsByOrderId, updateOrderProductionStatus } from '@/lib/db'
import type { ProductionStatus } from '@/types'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }
  try {
    const { orderId } = await params
    const [order, contributions] = await Promise.all([
      getOrderById(orderId),
      getContributionsByOrderId(orderId),
    ])
    if (!order) {
      return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 })
    }
    return NextResponse.json({ order, contributions })
  } catch (err) {
    console.error('[GET /api/admin/orders/[orderId]]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }
  try {
    const { orderId } = await params
    const { production_status } = await req.json()
    await updateOrderProductionStatus(orderId, production_status as ProductionStatus)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[PATCH /api/admin/orders/[orderId]]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

import { type NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/auth'
import { getAllOrders } from '@/lib/db'

export async function GET(_req: NextRequest): Promise<NextResponse> {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }
  try {
    const orders = await getAllOrders()
    return NextResponse.json({ orders })
  } catch (err) {
    console.error('[GET /api/admin/orders]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

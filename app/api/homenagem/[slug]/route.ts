import { NextRequest, NextResponse } from 'next/server'
import { getOrderBySlug, getContributionsByOrderId } from '@/lib/db'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const order = await getOrderBySlug(slug)

    if (!order || order.production_status !== 'published') {
      return NextResponse.json({ error: 'Homenagem não encontrada' }, { status: 404 })
    }

    const contributions = await getContributionsByOrderId(order.id)

    // Strip sensitive fields before sending to browser
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { invite_token, buyer_whatsapp, buyer_email, ...publicOrder } = order

    return NextResponse.json({ order: publicOrder, contributions })
  } catch (err) {
    console.error('[GET /api/homenagem/[slug]]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

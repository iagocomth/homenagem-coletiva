import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/auth'
import { publishOrder } from '@/lib/db'
import { getHomengemUrl } from '@/lib/utils'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }
  try {
    const { orderId } = await params
    const body = await req.json()

    const { final_title, final_intro, final_message, final_template } = body

    if (!final_title || !final_intro || !final_message) {
      return NextResponse.json(
        { error: 'Título, introdução e mensagem final são obrigatórios' },
        { status: 400 }
      )
    }

    const order = await publishOrder(orderId, {
      final_title,
      final_intro,
      final_message,
      final_template: final_template || 'classico',
    })

    const url = getHomengemUrl(order.final_slug!)

    return NextResponse.json({ order, url })
  } catch (err) {
    console.error('[POST /api/admin/orders/[orderId]/publish]', err)
    return NextResponse.json({ error: 'Erro ao publicar homenagem' }, { status: 500 })
  }
}

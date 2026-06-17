import { NextRequest, NextResponse } from 'next/server'
import { createContribution, getOrderByToken } from '@/lib/db'
import { contributionSchema } from '@/lib/validators'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { token, ...contributionData } = body

    if (!token) {
      return NextResponse.json({ error: 'Token inválido' }, { status: 400 })
    }

    const order = await getOrderByToken(token)
    if (!order) {
      return NextResponse.json({ error: 'Link de convite inválido' }, { status: 404 })
    }

    const parsed = contributionSchema.safeParse(contributionData)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const contribution = await createContribution({
      order_id: order.id,
      ...parsed.data,
    })

    return NextResponse.json({ contribution }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/contributions]', err)
    return NextResponse.json({ error: 'Erro ao salvar contribuição' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { createOrder } from '@/lib/db'
import { createOrderSchema } from '@/lib/validators'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = createOrderSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { terms_accepted: _terms, ...orderData } = parsed.data

    const order = await createOrder(orderData)

    return NextResponse.json({ order }, { status: 201 })
  } catch (err) {
    console.error('[POST /api/orders]', err)
    return NextResponse.json(
      { error: 'Erro ao criar pedido. Tente novamente.' },
      { status: 500 }
    )
  }
}

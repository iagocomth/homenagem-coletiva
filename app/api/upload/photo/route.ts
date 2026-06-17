import { NextRequest, NextResponse } from 'next/server'
import { getOrderByToken } from '@/lib/db'
import { createServerSupabaseClient, isSupabaseConfigured } from '@/lib/supabase'

const MAX_SIZE_BYTES = 10 * 1024 * 1024 // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const token = formData.get('token') as string | null

    if (!file || !token) {
      return NextResponse.json({ error: 'Arquivo e token obrigatórios' }, { status: 400 })
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Formato de imagem não permitido. Use JPG, PNG ou WEBP.' },
        { status: 400 }
      )
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: 'Imagem muito grande. Máximo 10MB.' }, { status: 400 })
    }

    const order = await getOrderByToken(token)
    if (!order) {
      return NextResponse.json({ error: 'Token inválido' }, { status: 404 })
    }

    // Development fallback: return a placeholder URL
    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        url: `https://placehold.co/400x300?text=${encodeURIComponent(file.name)}`,
        dev_mode: true,
      })
    }

    const ext = file.name.split('.').pop()
    const path = `${order.id}/${Date.now()}.${ext}`
    const buffer = Buffer.from(await file.arrayBuffer())

    const db = createServerSupabaseClient()
    const { error } = await db.storage
      .from('contribution-photos')
      .upload(path, buffer, { contentType: file.type, upsert: false })

    if (error) throw new Error(error.message)

    const { data: urlData } = db.storage
      .from('contribution-photos')
      .getPublicUrl(path)

    return NextResponse.json({ url: urlData.publicUrl })
  } catch (err) {
    console.error('[POST /api/upload/photo]', err)
    return NextResponse.json({ error: 'Erro ao fazer upload' }, { status: 500 })
  }
}

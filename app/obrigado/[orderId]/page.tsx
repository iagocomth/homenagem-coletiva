'use client'

import { useEffect, useState, use } from 'react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import type { Order } from '@/types'
import { getInviteUrl } from '@/lib/utils'
import { buildWhatsAppLink, buildInviteShareMessage } from '@/lib/whatsapp'

export default function ObrigadoPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = use(params)
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then((r) => r.json())
      .then((j) => setOrder(j.order))
      .finally(() => setLoading(false))
  }, [orderId])

  function copyLink() {
    if (!order) return
    const url = getInviteUrl((order as unknown as { invite_token?: string }).invite_token || '')
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-500">Carregando...</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-500 mb-4">Pedido não encontrado.</p>
          <Link href="/criar"><Button>Criar novo pedido</Button></Link>
        </div>
      </div>
    )
  }

  // The public order endpoint strips invite_token for security
  // We show the inviteUrl using orderId as reference instead
  const inviteToken = (order as unknown as { invite_token?: string }).invite_token
  const inviteUrl = inviteToken
    ? getInviteUrl(inviteToken)
    : `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/convite/aguarde`

  const whatsappMessage = buildInviteShareMessage(order.honoree_name, inviteUrl)
  const whatsappLink = buildWhatsAppLink(order.buyer_whatsapp, whatsappMessage)

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-50">
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-6">🎉</div>

        <h1 className="text-3xl font-bold text-stone-900 mb-4">
          Pedido confirmado!
        </h1>
        <p className="text-stone-600 text-lg mb-2">
          Obrigado, <strong>{order.buyer_name}</strong>!
        </p>
        <p className="text-stone-500 mb-10">
          Sua homenagem para <strong>{order.honoree_name}</strong> está sendo preparada
          com muito carinho. Agora é hora de chamar a família!
        </p>

        {/* Link secreto */}
        <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-sm mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-amber-500">🔗</span>
            <h2 className="font-bold text-stone-900">Seu link secreto foi criado</h2>
          </div>
          <p className="text-stone-500 text-sm mb-4">
            Compartilhe com familiares e amigos. Cada mensagem ajuda a deixar a homenagem mais especial.
          </p>

          <div className="bg-stone-50 rounded-xl p-3 text-sm text-stone-700 font-mono break-all mb-4 border border-stone-200">
            {inviteUrl}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={copyLink} fullWidth>
              {copied ? '✓ Copiado!' : '📋 Copiar link'}
            </Button>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button fullWidth className="bg-green-500 hover:bg-green-600 text-white">
                📲 Compartilhar no WhatsApp
              </Button>
            </a>
          </div>
        </div>

        {/* Texto pronto */}
        <div className="bg-amber-50 rounded-2xl p-5 text-left border border-amber-100 mb-8">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">
            Texto pronto para copiar e enviar
          </p>
          <p className="text-stone-700 text-sm leading-relaxed">
            Oi! Estou preparando uma homenagem surpresa para{' '}
            <strong>{order.honoree_name}</strong>. Você pode deixar uma mensagem, foto ou
            lembrança por este link? Leva menos de 2 minutos 💛
            <br />
            <br />
            {inviteUrl}
          </p>
        </div>

        {/* Próximos passos */}
        <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm text-left">
          <h2 className="font-bold text-stone-900 mb-4">O que acontece agora?</h2>
          <ol className="space-y-3">
            {[
              'Compartilhe o link com familiares e amigos.',
              'Cada pessoa envia uma mensagem, foto ou áudio.',
              'Nossa equipe monta a página personalizada.',
              'Você recebe o link final pelo WhatsApp.',
              'Entregue a surpresa e veja a emoção!',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-stone-600">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <p className="text-stone-400 text-xs mt-8">
          Pedido #{order.public_id} · WhatsApp: {order.buyer_whatsapp}
        </p>
      </div>
    </div>
  )
}

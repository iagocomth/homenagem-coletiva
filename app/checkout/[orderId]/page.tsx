'use client'

import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { PLANS, OCCASION_LABELS, URGENT_DELIVERY_PRICE } from '@/types'
import type { Order } from '@/types'
import { formatCurrency } from '@/lib/payment'
import { formatDate } from '@/lib/utils'

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = use(params)
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [confirming, setConfirming] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const PIX_KEY = process.env.NEXT_PUBLIC_PIX_KEY || 'homenagem@exemplo.com.br'

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then((r) => r.json())
      .then((j) => setOrder(j.order))
      .catch(() => setError('Pedido não encontrado'))
      .finally(() => setLoading(false))
  }, [orderId])

  async function confirmPayment() {
    setConfirming(true)
    try {
      const res = await fetch('/api/payments/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      })
      if (!res.ok) throw new Error('Erro ao confirmar')
      router.push(`/obrigado/${orderId}`)
    } catch {
      setError('Não foi possível confirmar. Tente novamente.')
      setConfirming(false)
    }
  }

  function copyPix() {
    navigator.clipboard.writeText(PIX_KEY)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-500">Carregando pedido...</p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-500 mb-4">Pedido não encontrado.</p>
          <Link href="/criar">
            <Button>Criar novo pedido</Button>
          </Link>
        </div>
      </div>
    )
  }

  const plan = PLANS.find((p) => p.id === order.selected_plan)

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-4xl mb-4">💛</div>
          <h1 className="text-2xl font-bold text-stone-900 mb-2">
            Falta só o pagamento!
          </h1>
          <p className="text-stone-500 text-sm">
            Após a confirmação, você recebe o link secreto para compartilhar com a família.
          </p>
        </div>

        {/* Resumo */}
        <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm mb-6">
          <h2 className="font-bold text-stone-900 mb-4">Resumo do pedido</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-500">Pedido</span>
              <span className="font-mono text-stone-700">#{order.public_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Comprador</span>
              <span className="text-stone-700">{order.buyer_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Homenageado</span>
              <span className="text-stone-700 font-semibold">{order.honoree_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Ocasião</span>
              <span className="text-stone-700">{OCCASION_LABELS[order.occasion]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Entrega desejada</span>
              <span className="text-stone-700">{formatDate(order.desired_delivery_date)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Plano</span>
              <span className="text-stone-700">{plan?.name}</span>
            </div>
            {order.urgent_delivery && (
              <div className="flex justify-between">
                <span className="text-stone-500">⚡ Entrega urgente</span>
                <span className="text-stone-700">+{formatCurrency(URGENT_DELIVERY_PRICE)}</span>
              </div>
            )}
            <div className="border-t border-stone-100 pt-3 mt-3 flex justify-between">
              <span className="font-bold text-stone-900">Total</span>
              <span className="font-bold text-amber-600 text-xl">
                {formatCurrency(order.total_amount)}
              </span>
            </div>
          </div>
        </div>

        {/* Instrução de Pix */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-6">
          <h2 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
            <span>📱</span> Pague via Pix
          </h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-stone-600 mb-2">
                Copie a chave Pix abaixo e faça a transferência no seu banco:
              </p>
              <div className="flex gap-2">
                <div className="flex-1 bg-white rounded-xl border border-amber-200 p-3 font-mono text-sm text-stone-700 break-all">
                  {PIX_KEY}
                </div>
                <button
                  onClick={copyPix}
                  className="px-4 py-2 bg-amber-500 text-white rounded-xl text-sm font-semibold hover:bg-amber-600 transition-colors flex-shrink-0"
                >
                  {copied ? '✓' : 'Copiar'}
                </button>
              </div>
            </div>

            <div className="text-sm text-stone-600 bg-white rounded-xl p-4 border border-amber-100">
              <p className="font-semibold mb-1">Como proceder:</p>
              <ol className="list-decimal list-inside space-y-1 text-stone-500">
                <li>Abra seu banco e acesse a opção Pix</li>
                <li>Cole a chave Pix acima</li>
                <li>Informe o valor de <strong className="text-amber-600">{formatCurrency(order.total_amount)}</strong></li>
                <li>Confirme o pagamento</li>
                <li>Clique em &ldquo;Já paguei&rdquo; abaixo</li>
              </ol>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm mb-4">
            {error}
          </div>
        )}

        <Button
          size="xl"
          fullWidth
          onClick={confirmPayment}
          loading={confirming}
        >
          ✓ Já paguei — confirmar pedido
        </Button>

        <p className="text-center text-xs text-stone-400 mt-4">
          Seu pedido será ativado após confirmação manual do pagamento.
          Você receberá o link secreto em até 1h pelo WhatsApp.
        </p>
      </div>
    </div>
  )
}

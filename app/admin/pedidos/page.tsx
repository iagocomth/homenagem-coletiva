'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { Order, PaymentStatus, ProductionStatus } from '@/types'
import {
  OCCASION_LABELS,
  PAYMENT_STATUS_LABELS,
  PRODUCTION_STATUS_LABELS,
  PLANS,
} from '@/types'
import { Badge } from '@/components/ui/Badge'
import { formatDate, formatCurrency } from '@/lib/utils'

function paymentBadgeVariant(status: PaymentStatus) {
  if (status === 'paid' || status === 'simulated_paid') return 'success'
  if (status === 'pending' || status === 'awaiting_manual_confirmation') return 'warning'
  if (status === 'failed' || status === 'refunded') return 'error'
  return 'default'
}

function productionBadgeVariant(status: ProductionStatus) {
  if (status === 'published' || status === 'delivered') return 'success'
  if (status === 'in_production' || status === 'final_review') return 'info'
  if (status === 'cancelled') return 'error'
  return 'default'
}

type FilterType = 'all' | PaymentStatus | ProductionStatus | 'urgent'

export default function AdminPedidosPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    fetch('/api/admin/orders')
      .then(async (r) => {
        if (r.status === 401) {
          router.push('/admin/login')
          return
        }
        const j = await r.json()
        setOrders(j.orders || [])
      })
      .finally(() => setLoading(false))
  }, [router])

  const filtered = orders.filter((o) => {
    if (filter === 'all') return true
    if (filter === 'urgent') return o.urgent_delivery
    if (Object.keys(PAYMENT_STATUS_LABELS).includes(filter)) {
      return o.payment_status === filter
    }
    return o.production_status === filter
  })

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'Todos' },
    { key: 'pending', label: 'Aguardando pagamento' },
    { key: 'awaiting_manual_confirmation', label: 'Confirmar pagamento' },
    { key: 'paid', label: 'Pagos' },
    { key: 'collecting', label: 'Coletando mensagens' },
    { key: 'in_production', label: 'Em produção' },
    { key: 'published', label: 'Publicados' },
    { key: 'urgent', label: '⚡ Urgentes' },
  ]

  return (
    <div className="min-h-screen bg-stone-100">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-stone-900">💛 Painel Admin</h1>
            <p className="text-stone-400 text-sm">Homenagem Coletiva Express</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-stone-500">
            <span>{orders.length} pedidos</span>
            <Link href="/" className="hover:text-stone-800">Ver site</Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex gap-2 flex-wrap mb-6">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                filter === f.key
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-amber-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-16 text-stone-400">Carregando pedidos...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-stone-400">
            Nenhum pedido encontrado.
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-stone-50 border-b border-stone-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Pedido</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Comprador</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Homenageado</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Plano</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Pagamento</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Produção</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Entrega</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium">Data</th>
                    <th className="text-left px-4 py-3 text-stone-500 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filtered.map((order) => {
                    const plan = PLANS.find((p) => p.id === order.selected_plan)
                    return (
                      <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-mono font-bold text-stone-900">
                            #{order.public_id}
                          </div>
                          {order.urgent_delivery && (
                            <span className="text-xs text-amber-600">⚡ Urgente</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-stone-900">{order.buyer_name}</div>
                          <div className="text-stone-400">{order.buyer_whatsapp}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-stone-900">{order.honoree_name}</div>
                          <div className="text-stone-400">{OCCASION_LABELS[order.occasion]}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div>{plan?.name}</div>
                          <div className="text-amber-600 font-semibold">
                            {formatCurrency(order.total_amount)}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={paymentBadgeVariant(order.payment_status)}>
                            {PAYMENT_STATUS_LABELS[order.payment_status]}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={productionBadgeVariant(order.production_status)}>
                            {PRODUCTION_STATUS_LABELS[order.production_status]}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-stone-600">
                          {formatDate(order.desired_delivery_date)}
                        </td>
                        <td className="px-4 py-3 text-stone-400">
                          {formatDate(order.created_at)}
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href={`/admin/pedidos/${order.id}`}
                            className="text-amber-600 font-medium hover:underline whitespace-nowrap"
                          >
                            Ver detalhes →
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

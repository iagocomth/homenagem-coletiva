'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { Order, Contribution, ProductionStatus, FinalTemplate } from '@/types'
import {
  OCCASION_LABELS,
  TONE_LABELS,
  PAYMENT_STATUS_LABELS,
  PLANS,
} from '@/types'
import { Badge } from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import { formatDate, formatDateTime, getInviteUrl, getHomengemUrl, formatCurrency } from '@/lib/utils'
import { buildWhatsAppLink, buildAdminContactMessage } from '@/lib/whatsapp'

const PRODUCTION_OPTIONS: { value: ProductionStatus; label: string }[] = [
  { value: 'new', label: 'Novo' },
  { value: 'collecting', label: 'Coletando mensagens' },
  { value: 'ready_to_produce', label: 'Pronto para produção' },
  { value: 'in_production', label: 'Em produção' },
  { value: 'final_review', label: 'Revisão final' },
  { value: 'published', label: 'Publicado' },
  { value: 'delivered', label: 'Entregue' },
  { value: 'cancelled', label: 'Cancelado' },
]

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = use(params)
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [contributions, setContributions] = useState<Contribution[]>([])
  const [loading, setLoading] = useState(true)
  const [statusUpdating, setStatusUpdating] = useState(false)
  const [publishLoading, setPublishLoading] = useState(false)
  const [publishError, setPublishError] = useState('')
  const [publishSuccess, setPublishSuccess] = useState('')
  const [copiedInvite, setCopiedInvite] = useState(false)

  const [finalTitle, setFinalTitle] = useState('')
  const [finalIntro, setFinalIntro] = useState('')
  const [finalMessage, setFinalMessage] = useState('')
  const [finalTemplate, setFinalTemplate] = useState<FinalTemplate>('classico')

  useEffect(() => {
    fetch(`/api/admin/orders/${orderId}`)
      .then(async (r) => {
        if (r.status === 401) { router.push('/admin/login'); return }
        const j = await r.json()
        setOrder(j.order)
        setContributions(j.contributions || [])
        if (j.order?.final_title) setFinalTitle(j.order.final_title)
        if (j.order?.final_intro) setFinalIntro(j.order.final_intro)
        if (j.order?.final_message) setFinalMessage(j.order.final_message)
        if (j.order?.final_template) setFinalTemplate(j.order.final_template)
      })
      .finally(() => setLoading(false))
  }, [orderId, router])

  async function updateStatus(status: ProductionStatus) {
    setStatusUpdating(true)
    await fetch(`/api/admin/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ production_status: status }),
    })
    setOrder((o) => o ? { ...o, production_status: status } : o)
    setStatusUpdating(false)
  }

  async function publish() {
    if (!finalTitle || !finalIntro || !finalMessage) {
      setPublishError('Preencha título, introdução e mensagem final antes de publicar.')
      return
    }
    setPublishLoading(true)
    setPublishError('')
    setPublishSuccess('')
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ final_title: finalTitle, final_intro: finalIntro, final_message: finalMessage, final_template: finalTemplate }),
      })
      const j = await res.json()
      if (!res.ok) throw new Error(j.error)
      setOrder(j.order)
      setPublishSuccess(`Publicado! Link: ${j.url}`)
    } catch (e) {
      setPublishError(e instanceof Error ? e.message : 'Erro ao publicar')
    } finally {
      setPublishLoading(false)
    }
  }

  function copyInviteLink() {
    if (!order) return
    navigator.clipboard.writeText(getInviteUrl(order.invite_token))
    setCopiedInvite(true)
    setTimeout(() => setCopiedInvite(false), 2000)
  }

  if (loading) {
    return <div className="min-h-screen bg-stone-100 flex items-center justify-center"><p className="text-stone-400">Carregando...</p></div>
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-400 mb-4">Pedido não encontrado.</p>
          <Link href="/admin/pedidos"><Button>Voltar para lista</Button></Link>
        </div>
      </div>
    )
  }

  const plan = PLANS.find((p) => p.id === order.selected_plan)
  const inviteUrl = getInviteUrl(order.invite_token)
  const finalUrl = order.final_slug ? getHomengemUrl(order.final_slug) : null
  const contactLink = buildWhatsAppLink(order.buyer_whatsapp, buildAdminContactMessage(order.buyer_name, order.public_id))

  return (
    <div className="min-h-screen bg-stone-100">
      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Link href="/admin/pedidos" className="text-amber-600 hover:underline text-sm">← Pedidos</Link>
          <div>
            <h1 className="text-lg font-bold text-stone-900">Pedido #{order.public_id}</h1>
            <p className="text-stone-400 text-xs">{order.honoree_name} · {OCCASION_LABELS[order.occasion]}</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

        {/* Status */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <h2 className="font-bold text-stone-900 mb-4">Status do pedido</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-stone-400 mb-1">Pagamento</p>
              <Badge variant={order.payment_status === 'paid' || order.payment_status === 'simulated_paid' ? 'success' : 'warning'}>
                {PAYMENT_STATUS_LABELS[order.payment_status]}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-stone-400 mb-1">Produção</p>
              <div className="flex items-center gap-2">
                <Select
                  options={PRODUCTION_OPTIONS}
                  value={order.production_status}
                  onChange={(e) => updateStatus(e.target.value as ProductionStatus)}
                  className="text-sm py-1.5"
                />
                {statusUpdating && <span className="text-xs text-stone-400">Salvando...</span>}
              </div>
            </div>
          </div>
          <div className="text-xs text-stone-400">
            Criado em {formatDateTime(order.created_at)} · Entrega desejada: {formatDate(order.desired_delivery_date)}
            {order.urgent_delivery && ' · ⚡ Urgente'}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Comprador */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
            <h2 className="font-bold text-stone-900 mb-4">Comprador</h2>
            <div className="space-y-2 text-sm">
              <div><span className="text-stone-400">Nome:</span> <span className="font-medium">{order.buyer_name}</span></div>
              <div><span className="text-stone-400">WhatsApp:</span> <span>{order.buyer_whatsapp}</span></div>
              {order.buyer_email && <div><span className="text-stone-400">E-mail:</span> <span>{order.buyer_email}</span></div>}
            </div>
            <a href={contactLink} target="_blank" rel="noopener noreferrer" className="mt-4 block">
              <Button variant="outline" size="sm" fullWidth>📲 Abrir WhatsApp do cliente</Button>
            </a>
          </div>

          {/* Homenageado */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
            <h2 className="font-bold text-stone-900 mb-4">Homenageado</h2>
            <div className="space-y-2 text-sm">
              <div><span className="text-stone-400">Nome:</span> <span className="font-medium text-lg">{order.honoree_name}</span></div>
              <div><span className="text-stone-400">Relação:</span> <span>{order.relationship}</span></div>
              <div><span className="text-stone-400">Ocasião:</span> <span>{OCCASION_LABELS[order.occasion]}</span></div>
              <div><span className="text-stone-400">Tom:</span> <span>{TONE_LABELS[order.tone]}</span></div>
              <div><span className="text-stone-400">Plano:</span> <span>{plan?.name} — {formatCurrency(order.total_amount)}</span></div>
              {order.notes && <div className="pt-2 border-t border-stone-100"><span className="text-stone-400 block mb-1">Observações:</span><p className="text-stone-700 text-sm">{order.notes}</p></div>}
            </div>
          </div>
        </div>

        {/* Link secreto */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <h2 className="font-bold text-stone-900 mb-3">Link secreto de contribuição</h2>
          <div className="flex gap-2">
            <div className="flex-1 bg-stone-50 rounded-xl p-3 font-mono text-xs text-stone-600 break-all border border-stone-200">{inviteUrl}</div>
            <button onClick={copyInviteLink} className="px-4 bg-amber-100 text-amber-700 rounded-xl text-sm font-semibold hover:bg-amber-200 flex-shrink-0">
              {copiedInvite ? '✓' : 'Copiar'}
            </button>
          </div>
        </div>

        {/* Contribuições */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <h2 className="font-bold text-stone-900 mb-4">
            Contribuições recebidas{' '}
            <span className="text-amber-600">({contributions.length})</span>
          </h2>
          {contributions.length === 0 ? (
            <p className="text-stone-400 text-sm">Nenhuma contribuição ainda.</p>
          ) : (
            <div className="space-y-4">
              {contributions.map((c) => (
                <div key={c.id} className="bg-stone-50 rounded-xl p-4 border border-stone-200">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-semibold text-stone-900">{c.contributor_name}</span>
                      <span className="text-stone-400 text-xs ml-2">({c.contributor_relationship})</span>
                    </div>
                    <span className="text-xs text-stone-400">{formatDateTime(c.created_at)}</span>
                  </div>
                  <p className="text-stone-700 text-sm mb-2">{c.message}</p>
                  {c.memory && <p className="text-stone-500 text-xs italic mb-1">💭 {c.memory}</p>}
                  {c.quality && <p className="text-stone-500 text-xs">⭐ Qualidade: {c.quality}</p>}
                  {c.photo_url && (
                    <a href={c.photo_url} target="_blank" rel="noopener noreferrer" className="inline-block mt-2">
                      <img src={c.photo_url} alt="Foto" className="w-24 h-24 object-cover rounded-lg border border-stone-200" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Publicação */}
        <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-sm">
          <h2 className="font-bold text-stone-900 mb-5">Montar e publicar a homenagem</h2>
          <div className="space-y-4">
            <Input
              label="Título da homenagem"
              placeholder={`Para ${order.honoree_name}, com amor ❤️`}
              value={finalTitle}
              onChange={(e) => setFinalTitle(e.target.value)}
            />
            <Textarea
              label="Texto de abertura"
              placeholder="Uma mensagem de introdução emocionante..."
              value={finalIntro}
              onChange={(e) => setFinalIntro(e.target.value)}
              rows={3}
            />
            <Textarea
              label="Mensagem final"
              placeholder="Feche com uma mensagem especial..."
              value={finalMessage}
              onChange={(e) => setFinalMessage(e.target.value)}
              rows={3}
            />
            <Select
              label="Template visual"
              options={[
                { value: 'classico', label: 'Clássico elegante' },
                { value: 'afetivo', label: 'Afetivo / familiar' },
              ]}
              value={finalTemplate}
              onChange={(e) => setFinalTemplate(e.target.value as FinalTemplate)}
            />

            {publishError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-600 text-sm">{publishError}</div>
            )}
            {publishSuccess && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-green-700 text-sm">
                ✅ {publishSuccess}
                {finalUrl && (
                  <a href={finalUrl} target="_blank" rel="noopener noreferrer" className="block mt-1 text-green-600 underline">{finalUrl}</a>
                )}
              </div>
            )}

            <Button onClick={publish} loading={publishLoading} size="lg" fullWidth>
              🚀 Publicar homenagem
            </Button>

            {finalUrl && (
              <a href={finalUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" fullWidth>Ver página publicada →</Button>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

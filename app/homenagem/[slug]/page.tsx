'use client'

import { use, useEffect, useState } from 'react'
import type { Order, Contribution, FinalTemplate } from '@/types'
import { getHomengemUrl } from '@/lib/utils'
import { buildWhatsAppLink, buildFinalShareMessage } from '@/lib/whatsapp'
import QRCodeDisplay from '@/components/homenagem/QRCodeDisplay'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

function ClassicoTemplate({
  order,
  contributions,
  finalUrl,
}: {
  order: Order
  contributions: Contribution[]
  finalUrl: string
}) {
  const [copied, setCopied] = useState(false)

  function copyLink() {
    navigator.clipboard.writeText(finalUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareLink = buildWhatsAppLink('', buildFinalShareMessage(order.honoree_name, finalUrl))

  return (
    <div className="min-h-screen bg-stone-50" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Hero */}
      <div className="bg-gradient-to-b from-stone-800 to-stone-900 text-white py-20 px-4 text-center">
        <p className="text-amber-400 text-sm font-sans tracking-widest uppercase mb-4">
          Uma homenagem especial
        </p>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{order.final_title}</h1>
        <div className="w-16 h-0.5 bg-amber-400 mx-auto my-6" />
        <p className="text-stone-300 text-lg max-w-xl mx-auto leading-relaxed">
          {order.final_intro}
        </p>
      </div>

      {/* Mensagens */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-center text-2xl font-bold text-stone-900 mb-12">
          O que a família e os amigos dizem
        </h2>

        <div className="space-y-6">
          {contributions.map((c, i) => (
            <div
              key={c.id}
              className={cn(
                'bg-white rounded-2xl p-8 border border-stone-100 shadow-sm',
                i === 0 && 'border-amber-200 shadow-amber-100'
              )}
            >
              <div className="text-4xl text-stone-200 mb-3 leading-none">&ldquo;</div>
              <p className="text-stone-700 text-lg leading-relaxed mb-4">{c.message}</p>
              {c.memory && (
                <p className="text-stone-400 text-sm italic border-l-2 border-amber-300 pl-3 mb-3">
                  {c.memory}
                </p>
              )}
              {c.quality && (
                <p className="text-amber-600 text-sm">⭐ {c.quality}</p>
              )}
              {c.photo_url && (
                <img
                  src={c.photo_url}
                  alt={`Foto de ${c.contributor_name}`}
                  className="mt-4 rounded-xl max-h-64 object-cover w-full"
                />
              )}
              <div className="mt-4 pt-4 border-t border-stone-100 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {c.contributor_name[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-stone-900 text-sm">{c.contributor_name}</p>
                  <p className="text-stone-400 text-xs">{c.contributor_relationship}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mensagem final */}
        <div className="mt-16 text-center bg-amber-50 border border-amber-200 rounded-2xl p-10">
          <div className="text-4xl mb-4">💛</div>
          <p className="text-stone-700 text-xl leading-relaxed max-w-xl mx-auto">
            {order.final_message}
          </p>
        </div>

        {/* QR Code + Compartilhar */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center">
            <p className="text-stone-500 text-sm mb-4 font-sans">
              Acesse esta homenagem pelo QR Code:
            </p>
            <QRCodeDisplay url={finalUrl} />
          </div>
          <div className="space-y-3 font-sans">
            <Button fullWidth onClick={copyLink} variant="outline">
              {copied ? '✓ Link copiado!' : '📋 Copiar link desta homenagem'}
            </Button>
            <a href={shareLink} target="_blank" rel="noopener noreferrer">
              <Button fullWidth className="bg-green-500 hover:bg-green-600 text-white">
                📲 Compartilhar no WhatsApp
              </Button>
            </a>
          </div>
        </div>

        <p className="text-center text-stone-300 text-xs mt-16 font-sans">
          Homenagem criada com Homenagem Coletiva Express
        </p>
      </div>
    </div>
  )
}

function AfetivoTemplate({
  order,
  contributions,
  finalUrl,
}: {
  order: Order
  contributions: Contribution[]
  finalUrl: string
}) {
  const [copied, setCopied] = useState(false)

  function copyLink() {
    navigator.clipboard.writeText(finalUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareLink = buildWhatsAppLink('', buildFinalShareMessage(order.honoree_name, finalUrl))

  return (
    <div className="min-h-screen bg-amber-50" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-400 to-amber-600 text-white py-20 px-4 text-center">
        <div className="text-6xl mb-6">💛</div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{order.final_title}</h1>
        <p className="text-amber-100 text-lg max-w-xl mx-auto leading-relaxed mt-4">
          {order.final_intro}
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {contributions.map((c) => (
            <div key={c.id} className="bg-white rounded-3xl p-6 shadow-sm border border-amber-100">
              <p className="text-stone-700 leading-relaxed mb-4">{c.message}</p>
              {c.memory && (
                <p className="text-stone-400 text-sm italic mb-3">💭 {c.memory}</p>
              )}
              {c.photo_url && (
                <img
                  src={c.photo_url}
                  alt=""
                  className="w-full rounded-2xl max-h-48 object-cover mb-3"
                />
              )}
              <div className="flex items-center gap-2 border-t border-amber-50 pt-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm">
                  {c.contributor_name[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-stone-900 text-sm">{c.contributor_name}</p>
                  <p className="text-stone-400 text-xs">{c.contributor_relationship}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center bg-white rounded-3xl border border-amber-200 p-10 mb-12 shadow-sm">
          <div className="text-5xl mb-4">🌻</div>
          <p className="text-stone-700 text-xl leading-relaxed">{order.final_message}</p>
        </div>

        <div className="flex flex-col items-center gap-6 font-sans">
          <QRCodeDisplay url={finalUrl} />
          <div className="flex gap-3 w-full max-w-xs">
            <Button variant="outline" onClick={copyLink} fullWidth>
              {copied ? '✓' : '📋 Copiar'}
            </Button>
            <a href={shareLink} target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button fullWidth className="bg-green-500 hover:bg-green-600 text-white">
                📲 WhatsApp
              </Button>
            </a>
          </div>
        </div>

        <p className="text-center text-stone-300 text-xs mt-16 font-sans">
          Homenagem criada com Homenagem Coletiva Express
        </p>
      </div>
    </div>
  )
}

export default function HonemPagePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [order, setOrder] = useState<Order | null>(null)
  const [contributions, setContributions] = useState<Contribution[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`/api/homenagem/${slug}`)
      .then(async (r) => {
        if (!r.ok) { setNotFound(true); return }
        const j = await r.json()
        setOrder(j.order)
        setContributions(j.contributions)
      })
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <p className="text-stone-400">Carregando homenagem...</p>
      </div>
    )
  }

  if (notFound || !order) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4">😔</div>
          <h1 className="text-xl font-bold text-stone-900 mb-2">Homenagem não encontrada</h1>
          <p className="text-stone-400 text-sm">Este link pode estar incorreto ou a homenagem ainda não foi publicada.</p>
        </div>
      </div>
    )
  }

  const finalUrl = getHomengemUrl(slug)
  const template: FinalTemplate = order.final_template || 'classico'

  if (template === 'afetivo') {
    return <AfetivoTemplate order={order} contributions={contributions} finalUrl={finalUrl} />
  }

  return <ClassicoTemplate order={order} contributions={contributions} finalUrl={finalUrl} />
}

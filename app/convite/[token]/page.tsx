'use client'

import { use, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contributionSchema, type ContributionInput } from '@/lib/validators'
import { buildWhatsAppLink, buildInviteShareMessage } from '@/lib/whatsapp'
import { getInviteUrl } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'

interface OrderInfo {
  honoree_name: string
  relationship: string
  occasion: string
}

type Step = 'form' | 'thanks'

export default function ConvitePage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = use(params)
  const [orderInfo, setOrderInfo] = useState<OrderInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState<Step>('form')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [photoFile, setPhotoFile] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContributionInput>({
    resolver: zodResolver(contributionSchema),
    defaultValues: { consent: false },
  })

  useEffect(() => {
    // Fetch order info by token via a lightweight endpoint
    fetch(`/api/convite/${token}`)
      .then((r) => r.json())
      .then((j) => {
        if (j.order) setOrderInfo(j.order)
      })
      .catch(() => setError('Link inválido ou expirado'))
      .finally(() => setLoading(false))
  }, [token])

  async function onSubmit(data: ContributionInput) {
    setSubmitting(true)
    setError('')
    try {
      const body: Record<string, unknown> = { ...data, token }

      // If photo selected, upload it first (fallback: skip in dev)
      if (photoFile) {
        const formData = new FormData()
        formData.append('file', photoFile)
        formData.append('token', token)
        const uploadRes = await fetch('/api/upload/photo', {
          method: 'POST',
          body: formData,
        })
        if (uploadRes.ok) {
          const { url } = await uploadRes.json()
          body.photo_url = url
        }
      }

      const res = await fetch('/api/contributions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const j = await res.json()
        throw new Error(j.error || 'Erro ao enviar')
      }

      setStep('thanks')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao enviar contribuição')
    } finally {
      setSubmitting(false)
    }
  }

  function sendAnother() {
    reset()
    setPhotoFile(null)
    setStep('form')
    setError('')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <p className="text-stone-500">Carregando...</p>
      </div>
    )
  }

  if (!orderInfo && !loading) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">😕</div>
          <h1 className="text-xl font-bold text-stone-900 mb-2">Link inválido</h1>
          <p className="text-stone-500 text-sm">
            Este link pode ter expirado ou estar incorreto. Peça um novo link para quem te convidou.
          </p>
        </div>
      </div>
    )
  }

  const inviteUrl = getInviteUrl(token)
  const shareMsg = buildInviteShareMessage(orderInfo?.honoree_name ?? '', inviteUrl)
  const whatsappLink = buildWhatsAppLink('', shareMsg)

  if (step === 'thanks') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-6">💛</div>
          <h1 className="text-2xl font-bold text-stone-900 mb-3">
            Mensagem enviada com sucesso!
          </h1>
          <p className="text-stone-500 mb-8">
            Sua contribuição vai fazer parte de uma homenagem especial para{' '}
            <strong>{orderInfo?.honoree_name}</strong>. Obrigado por participar!
          </p>

          <div className="space-y-3">
            <Button fullWidth onClick={sendAnother} variant="outline">
              Enviar outra mensagem
            </Button>
            <a
              href={whatsappLink.replace('?text=', '?text=')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button fullWidth className="bg-green-500 hover:bg-green-600 text-white">
                📲 Convidar mais alguém pelo WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <div className="max-w-xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">💛</div>
          <h1 className="text-2xl font-bold text-stone-900 mb-2">
            Deixe sua mensagem para{' '}
            <span className="text-amber-600">{orderInfo?.honoree_name}</span>
          </h1>
          <p className="text-stone-500 text-sm max-w-sm mx-auto">
            Você foi convidado para fazer parte de uma homenagem especial. Escreva
            uma mensagem de coração — leva menos de 2 minutos.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm space-y-5">
            <Input
              label="Seu nome"
              placeholder="Maria Silva"
              required
              error={errors.contributor_name?.message}
              {...register('contributor_name')}
            />
            <Input
              label="Sua relação com o homenageado"
              placeholder="Ex: filha, amiga, colega de trabalho..."
              required
              error={errors.contributor_relationship?.message}
              {...register('contributor_relationship')}
            />
          </div>

          <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm space-y-5">
            <Textarea
              label="Sua mensagem"
              placeholder={`Escreva algo especial para ${orderInfo?.honoree_name}...`}
              required
              rows={5}
              error={errors.message?.message}
              {...register('message')}
            />
            <Textarea
              label="Uma lembrança marcante (opcional)"
              placeholder="Conte uma memória especial que vocês compartilharam..."
              rows={3}
              error={errors.memory?.message}
              {...register('memory')}
            />
            <Input
              label="Uma qualidade que admira nessa pessoa (opcional)"
              placeholder="Ex: generosidade, alegria, sabedoria..."
              error={errors.quality?.message}
              {...register('quality')}
            />
          </div>

          {/* Upload de foto */}
          <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
            <label className="text-sm font-medium text-stone-700 block mb-2">
              Foto especial (opcional)
            </label>
            <div className="border-2 border-dashed border-amber-200 rounded-xl p-4 text-center">
              {photoFile ? (
                <div className="space-y-2">
                  <p className="text-sm text-stone-700 font-medium">{photoFile.name}</p>
                  <button
                    type="button"
                    onClick={() => setPhotoFile(null)}
                    className="text-xs text-red-500 hover:underline"
                  >
                    Remover foto
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-stone-400 text-sm mb-2">📷 Toque para adicionar uma foto</p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="photo-upload"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
                  />
                  <label
                    htmlFor="photo-upload"
                    className="inline-block cursor-pointer text-sm text-amber-600 font-medium hover:underline"
                  >
                    Escolher foto
                  </label>
                  <p className="text-xs text-stone-400 mt-1">JPG, PNG até 10MB</p>
                </>
              )}
            </div>
          </div>

          {/* Consentimento */}
          <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="accent-amber-500 w-5 h-5 mt-0.5 flex-shrink-0"
                {...register('consent')}
              />
              <span className="text-sm text-stone-600 leading-relaxed">
                As mensagens, fotos, áudios e vídeos enviados serão usados
                exclusivamente para montar esta homenagem. Ao enviar, confirmo que
                tenho autorização para compartilhar esse conteúdo.
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-red-500 mt-2">{errors.consent.message}</p>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm">
              {error}
            </div>
          )}

          <Button type="submit" size="xl" fullWidth loading={submitting}>
            💛 Enviar minha mensagem
          </Button>
        </form>
      </div>
    </div>
  )
}

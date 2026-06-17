'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createOrderSchema } from '@/lib/validators'
import { PLANS, OCCASION_LABELS, TONE_LABELS, URGENT_DELIVERY_PRICE } from '@/types'
import { formatCurrency } from '@/lib/payment'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'

type FieldErrors = Record<string, string>

function CriarForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const defaultPlan = searchParams.get('plano') || 'familia'

  const [form, setForm] = useState({
    buyer_name: '',
    buyer_whatsapp: '',
    buyer_email: '',
    honoree_name: '',
    relationship: '',
    occasion: '',
    desired_delivery_date: '',
    selected_plan: defaultPlan,
    tone: 'emocionante',
    notes: '',
    urgent_delivery: false,
    terms_accepted: false,
  })

  function set(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => { const next = { ...prev }; delete next[field]; return next })
  }

  const plan = PLANS.find((p) => p.id === form.selected_plan)
  const total = (plan?.price ?? 0) + (form.urgent_delivery ? URGENT_DELIVERY_PRICE : 0)

  const occasionOptions = Object.entries(OCCASION_LABELS).map(([value, label]) => ({ value, label }))
  const toneOptions = Object.entries(TONE_LABELS).map(([value, label]) => ({ value, label }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setFieldErrors({})

    const parsed = createOrderSchema.safeParse({
      ...form,
      urgent_delivery: Boolean(form.urgent_delivery),
      terms_accepted: Boolean(form.terms_accepted),
    })

    if (!parsed.success) {
      const errs: FieldErrors = {}
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as string
        errs[key] = issue.message
      })
      setFieldErrors(errs)
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Erro ao criar pedido')
      router.push(`/checkout/${json.order.id}`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro inesperado')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <Link href="/" className="text-amber-600 text-sm hover:underline flex items-center gap-1 mb-8">
          ← Voltar
        </Link>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-stone-900 mb-3">Criar minha homenagem</h1>
          <p className="text-stone-500">Preencha os dados abaixo. Leva menos de 3 minutos.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Dados do comprador */}
          <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm space-y-5">
            <h2 className="font-bold text-stone-900 text-lg">Seus dados</h2>
            <Input
              label="Seu nome completo"
              placeholder="Ana Paula Silva"
              required
              value={form.buyer_name}
              onChange={(e) => set('buyer_name', e.target.value)}
              error={fieldErrors.buyer_name}
            />
            <Input
              label="Seu WhatsApp (só números)"
              placeholder="11999999999"
              type="tel"
              required
              hint="Você receberá o link da homenagem pronta aqui."
              value={form.buyer_whatsapp}
              onChange={(e) => set('buyer_whatsapp', e.target.value)}
              error={fieldErrors.buyer_whatsapp}
            />
            <Input
              label="Seu e-mail (opcional)"
              placeholder="ana@email.com"
              type="email"
              value={form.buyer_email}
              onChange={(e) => set('buyer_email', e.target.value)}
              error={fieldErrors.buyer_email}
            />
          </div>

          {/* Dados da homenagem */}
          <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm space-y-5">
            <h2 className="font-bold text-stone-900 text-lg">Sobre a homenagem</h2>
            <Input
              label="Nome de quem vai receber a homenagem"
              placeholder="Roberto"
              required
              value={form.honoree_name}
              onChange={(e) => set('honoree_name', e.target.value)}
              error={fieldErrors.honoree_name}
            />
            <Input
              label="Qual é a sua relação com essa pessoa?"
              placeholder="Ex: filho, filha, sobrinho, amigo..."
              required
              value={form.relationship}
              onChange={(e) => set('relationship', e.target.value)}
              error={fieldErrors.relationship}
            />
            <Select
              label="Qual é a ocasião?"
              options={occasionOptions}
              placeholder="Selecione a ocasião"
              required
              value={form.occasion}
              onChange={(e) => set('occasion', e.target.value)}
              error={fieldErrors.occasion}
            />
            <Input
              label="Data de entrega desejada"
              type="date"
              required
              value={form.desired_delivery_date}
              onChange={(e) => set('desired_delivery_date', e.target.value)}
              error={fieldErrors.desired_delivery_date}
            />
            <Select
              label="Tom da homenagem"
              options={toneOptions}
              required
              value={form.tone}
              onChange={(e) => set('tone', e.target.value)}
              error={fieldErrors.tone}
            />
            <Textarea
              label="Observações importantes (opcional)"
              placeholder="Ex: tema favorito da pessoa, algo especial que a família vai querer incluir..."
              hint="Qualquer detalhe que ajude a personalizar a homenagem."
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              error={fieldErrors.notes}
            />
          </div>

          {/* Plano */}
          <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm space-y-5">
            <h2 className="font-bold text-stone-900 text-lg">Escolha o plano</h2>
            <div className="space-y-3">
              {PLANS.map((p) => (
                <label
                  key={p.id}
                  className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    form.selected_plan === p.id
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-stone-200 hover:border-amber-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="selected_plan"
                    value={p.id}
                    checked={form.selected_plan === p.id}
                    onChange={() => set('selected_plan', p.id)}
                    className="mt-1 accent-amber-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-stone-900">{p.name}</span>
                      <span className="font-bold text-amber-600">{formatCurrency(p.price)}</span>
                    </div>
                    <ul className="mt-2 space-y-1">
                      {p.features.map((f, i) => (
                        <li key={i} className="text-xs text-stone-500 flex items-center gap-1">
                          <span className="text-green-500">✓</span> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </label>
              ))}
            </div>

            <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-stone-200 cursor-pointer hover:border-amber-200 transition-all">
              <input
                type="checkbox"
                className="accent-amber-500 w-5 h-5"
                checked={form.urgent_delivery}
                onChange={(e) => set('urgent_delivery', e.target.checked)}
              />
              <div>
                <p className="font-semibold text-stone-900">
                  ⚡ Entrega urgente — +{formatCurrency(URGENT_DELIVERY_PRICE)}
                </p>
                <p className="text-xs text-stone-500">Sua homenagem pronta em até 24h.</p>
              </div>
            </label>

            <div className="bg-amber-50 rounded-xl p-4 flex justify-between items-center">
              <span className="font-semibold text-stone-700">Total</span>
              <span className="text-2xl font-bold text-amber-600">{formatCurrency(total)}</span>
            </div>
          </div>

          {/* Termos */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="accent-amber-500 w-5 h-5 mt-0.5 flex-shrink-0"
              checked={form.terms_accepted}
              onChange={(e) => set('terms_accepted', e.target.checked)}
            />
            <span className="text-sm text-stone-600">
              Li e aceito os{' '}
              <a href="/termos" className="text-amber-600 underline" target="_blank" rel="noreferrer">
                termos de uso
              </a>{' '}
              e a{' '}
              <a href="/privacidade" className="text-amber-600 underline" target="_blank" rel="noreferrer">
                política de privacidade
              </a>
              .
            </span>
          </label>
          {fieldErrors.terms_accepted && (
            <p className="text-xs text-red-500">{fieldErrors.terms_accepted}</p>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm">
              {error}
            </div>
          )}

          <Button type="submit" size="xl" fullWidth loading={submitting}>
            Continuar para pagamento →
          </Button>
        </form>
      </div>
    </div>
  )
}

export default function CriarPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p>Carregando...</p>
      </div>
    }>
      <CriarForm />
    </Suspense>
  )
}

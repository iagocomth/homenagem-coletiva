import Link from 'next/link'
import Button from '@/components/ui/Button'
import { PLANS, URGENT_DELIVERY_PRICE } from '@/types'
import { formatCurrency } from '@/lib/payment'

export default function Plans() {
  return (
    <section id="planos" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Escolha o seu plano
          </h2>
          <p className="text-lg text-stone-500 max-w-xl mx-auto">
            Sem assinatura. Você paga uma vez e recebe a homenagem completa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl border-2 p-8 flex flex-col ${
                plan.highlight
                  ? 'border-amber-500 bg-amber-50 shadow-lg scale-105'
                  : 'border-stone-200 bg-white'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                  MAIS ESCOLHIDO
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-stone-900 mb-1">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-amber-600">
                    {formatCurrency(plan.price)}
                  </span>
                  <span className="text-stone-400 text-sm">/ homenagem</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                    <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href={`/criar?plano=${plan.id}`}>
                <Button
                  fullWidth
                  variant={plan.highlight ? 'primary' : 'outline'}
                  size="lg"
                >
                  Escolher plano
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center bg-stone-50 rounded-2xl p-6 border border-stone-200">
          <p className="text-stone-700 font-medium">
            ⚡ Entrega urgente em 24h — adicional de{' '}
            <strong className="text-amber-600">{formatCurrency(URGENT_DELIVERY_PRICE)}</strong>
          </p>
          <p className="text-stone-400 text-sm mt-1">
            Disponível para todos os planos.
          </p>
        </div>
      </div>
    </section>
  )
}

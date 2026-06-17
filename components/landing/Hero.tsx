import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-amber-50 to-stone-50 pt-16 pb-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
          <span>✨</span>
          <span>Presente digital que emociona de verdade</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-stone-900 leading-tight mb-6">
          Junte mensagens da família inteira em uma{' '}
          <span className="text-amber-600">homenagem surpresa</span>{' '}
          inesquecível
        </h1>

        <p className="text-xl text-stone-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Você recebe um link secreto, seus familiares enviam mensagens, fotos e
          áudios, e nós transformamos tudo em uma página personalizada com QR
          Code para emocionar quem você ama.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/criar">
            <Button size="xl" className="w-full sm:w-auto">
              💛 Criar minha homenagem
            </Button>
          </Link>
          <a href="#como-funciona">
            <Button size="xl" variant="outline" className="w-full sm:w-auto">
              Ver como funciona
            </Button>
          </a>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-stone-500">
          <div className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Link secreto para a família contribuir</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Página personalizada com QR Code</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            <span>Entrega em até 48h</span>
          </div>
        </div>

        {/* Visual mockup */}
        <div className="mt-16 bg-white rounded-3xl shadow-xl border border-stone-100 p-8 max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-auto text-xs text-stone-400">homenagem.app/roberto</span>
          </div>
          <div className="text-left space-y-4">
            <div className="text-center pb-4 border-b border-stone-100">
              <p className="text-2xl font-bold text-stone-900">Para Roberto</p>
              <p className="text-amber-600 mt-1">Uma homenagem com amor da família ❤️</p>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Ana', msg: 'Pai, obrigado por sempre estar presente.' },
                { name: 'Carlos', msg: 'Nunca esqueço dos domingos em família.' },
                { name: 'Mariana', msg: 'Seu jeito simples de cuidar da gente é o nosso maior presente.' },
              ].map((item, i) => (
                <div key={i} className="bg-amber-50 rounded-xl p-3">
                  <p className="font-semibold text-sm text-amber-700">{item.name}</p>
                  <p className="text-stone-700 text-sm mt-1">{item.msg}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

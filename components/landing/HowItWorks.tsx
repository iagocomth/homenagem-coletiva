const steps = [
  {
    number: '01',
    emoji: '🛒',
    title: 'Você escolhe o plano',
    description:
      'Escolha o plano ideal, preencha os dados da homenagem e finalize o pedido em menos de 3 minutos.',
  },
  {
    number: '02',
    emoji: '🔗',
    title: 'Receba o link secreto',
    description:
      'Você recebe um link exclusivo para compartilhar com familiares e amigos sem que o homenageado saiba.',
  },
  {
    number: '03',
    emoji: '💬',
    title: 'A família contribui',
    description:
      'Cada pessoa envia uma mensagem, foto, áudio ou lembrança especial. Tudo sem precisar criar conta.',
  },
  {
    number: '04',
    emoji: '🎨',
    title: 'Nós montamos tudo',
    description:
      'Organizamos todas as contribuições em uma página bonita, personalizada e com QR Code.',
  },
  {
    number: '05',
    emoji: '🎁',
    title: 'Você entrega a surpresa',
    description:
      'Você recebe o link final pelo WhatsApp e entrega a homenagem no dia especial. Simples assim.',
  },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Como funciona
          </h2>
          <p className="text-lg text-stone-500 max-w-xl mx-auto">
            Do pedido até a entrega, tudo simples e guiado.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-amber-100 z-0" />
              )}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-amber-50 border-2 border-amber-100 flex items-center justify-center text-3xl mb-4 shadow-sm">
                  {step.emoji}
                </div>
                <span className="text-xs font-bold text-amber-500 mb-1">
                  PASSO {step.number}
                </span>
                <h3 className="font-bold text-stone-900 mb-2 text-sm leading-tight">
                  {step.title}
                </h3>
                <p className="text-stone-500 text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

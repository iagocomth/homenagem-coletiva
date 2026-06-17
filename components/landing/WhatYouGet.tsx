const features = [
  {
    emoji: '📄',
    title: 'Página personalizada',
    description:
      'Uma página bonita com nome, foto e todas as mensagens organizadas com cuidado.',
  },
  {
    emoji: '📱',
    title: 'QR Code exclusivo',
    description:
      'Um QR Code da homenagem para imprimir ou enviar. A pessoa acessa diretamente do celular.',
  },
  {
    emoji: '💬',
    title: 'Mensagens da família',
    description:
      'Todos podem contribuir com uma mensagem, mesmo quem mora longe ou não tem muita habilidade com tecnologia.',
  },
  {
    emoji: '📷',
    title: 'Fotos e memórias',
    description:
      'A família pode enviar fotos especiais que ficam lindas dentro da página da homenagem.',
  },
  {
    emoji: '🎵',
    title: 'Áudios e vídeos',
    description:
      'No plano Premium, é possível enviar um áudio ou vídeo curto. Fica ainda mais emocionante.',
  },
  {
    emoji: '📲',
    title: 'Link para WhatsApp',
    description:
      'Você recebe tudo pelo WhatsApp e pode compartilhar a homenagem com um toque.',
  },
]

export default function WhatYouGet() {
  return (
    <section className="py-20 px-4 bg-amber-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            O que você recebe
          </h2>
          <p className="text-lg text-stone-500 max-w-xl mx-auto">
            Uma homenagem completa, pronta para emocionar.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm"
            >
              <div className="text-3xl mb-3">{feature.emoji}</div>
              <h3 className="font-bold text-stone-900 mb-2">{feature.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

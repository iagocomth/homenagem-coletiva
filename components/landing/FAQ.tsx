'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Como funciona o link secreto?',
    a: 'Após o pedido, você recebe um link único. Só você tem esse link. Quando compartilha com a família, cada pessoa acessa e deixa a contribuição sem que o homenageado saiba de nada.',
  },
  {
    q: 'Precisa criar conta para deixar mensagem?',
    a: 'Não. A família entra no link e manda a mensagem sem precisar criar conta, baixar app ou fazer login. É simples assim.',
  },
  {
    q: 'Em quanto tempo recebo a homenagem pronta?',
    a: 'O prazo padrão é até 48 horas após a confirmação do pagamento. Se precisar antes, tem a opção de entrega urgente em 24h por um adicional de R$ 30.',
  },
  {
    q: 'Como eu recebo a homenagem finalizada?',
    a: 'Você recebe o link da página final direto no WhatsApp. A partir daí, pode enviar para o homenageado ou imprimir o QR Code como presente.',
  },
  {
    q: 'Posso mandar fotos e áudios?',
    a: 'Depende do plano. O Plano Família inclui fotos. O Plano Premium inclui fotos, áudios e vídeos curtos. No Básico, apenas mensagens de texto.',
  },
  {
    q: 'O que acontece com as fotos e vídeos depois?',
    a: 'Todo o conteúdo é usado exclusivamente para montar a homenagem. Não compartilhamos, vendemos ou usamos de outra forma. Os dados ficam seguros.',
  },
  {
    q: 'Posso usar para qualquer data?',
    a: 'Sim! Além das datas comemorativas, você pode usar para aniversários, aposentadorias, formaturas ou qualquer ocasião especial.',
  },
  {
    q: 'Como é feito o pagamento?',
    a: 'Aceitamos Pix. O pedido é confirmado após a comprovação do pagamento e a homenagem entra em produção imediatamente.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Dúvidas frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-stone-200 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-stone-900 text-sm md:text-base">
                  {faq.q}
                </span>
                <span className="text-amber-500 flex-shrink-0 text-lg">
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-stone-600 text-sm leading-relaxed border-t border-stone-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

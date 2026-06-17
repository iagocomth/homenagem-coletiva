import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function FinalCTA() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-amber-500 to-amber-600 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-5xl block mb-6">💛</span>
        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
          Quem você quer homenagear hoje?
        </h2>
        <p className="text-lg text-amber-100 mb-10 max-w-xl mx-auto leading-relaxed">
          Em menos de 5 minutos, o pedido está feito e o link secreto está na
          sua mão. A família faz o resto.
        </p>
        <Link href="/criar">
          <Button
            size="xl"
            className="bg-white text-amber-600 hover:bg-amber-50 shadow-xl w-full sm:w-auto"
          >
            Quero fazer uma surpresa agora
          </Button>
        </Link>
        <p className="text-amber-200 text-sm mt-6">
          Pagamento via Pix · Entrega em até 48h · Sem complicação
        </p>
      </div>
    </section>
  )
}

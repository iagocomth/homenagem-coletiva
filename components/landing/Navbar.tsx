import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">💛</span>
          <span className="font-bold text-stone-900 text-lg leading-tight">
            Homenagem<br className="hidden sm:block" />
            <span className="text-amber-600"> Coletiva</span>
          </span>
        </Link>
        <Link href="/criar">
          <Button size="sm">Criar minha homenagem</Button>
        </Link>
      </div>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-xl">💛</span>
          <span className="text-white font-semibold">Homenagem Coletiva Express</span>
        </div>
        <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <a href="/termos" className="hover:text-white transition-colors">Termos de uso</a>
          <a href="/privacidade" className="hover:text-white transition-colors">Privacidade</a>
        </div>
      </div>
    </footer>
  )
}

const cases = [
  { emoji: '👨', title: 'Dia dos Pais', desc: 'A família toda contribui com mensagens e fotos. O pai recebe uma página que nunca vai esquecer.' },
  { emoji: '👩', title: 'Dia das Mães', desc: 'Filhos, netos, marido. Cada um manda uma mensagem e você entrega como presente digital.' },
  { emoji: '💑', title: 'Dia dos Namorados', desc: 'Amigos e família de ambos contribuem. Uma surpresa que vai bem além de um presente comum.' },
  { emoji: '🎂', title: 'Aniversário', desc: 'Perfeito para aniversários de 15 anos, bodas, décadas importantes. Algo que fica para sempre.' },
  { emoji: '🎓', title: 'Formatura', desc: 'Professores, colegas e família. Uma página com tudo que a formanda representa para cada um.' },
  { emoji: '🌟', title: 'Aposentadoria', desc: 'Colegas de trabalho, amigos e família celebram uma fase que merece ser eternizada.' },
]

export default function UseCases() {
  return (
    <section className="py-20 px-4 bg-stone-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Para qual ocasião é a sua homenagem?
          </h2>
          <p className="text-lg text-stone-500 max-w-xl mx-auto">
            Funciona para qualquer data especial. Quanto mais próxima a data, mais a surpresa emociona.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {cases.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all"
            >
              <span className="text-3xl block mb-3">{c.emoji}</span>
              <h3 className="font-bold text-stone-900 mb-2">{c.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

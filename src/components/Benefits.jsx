const benefits = [
  { icon: '🌱', title: 'Grãos selecionados', text: 'Cafés especiais de pequenos produtores brasileiros.' },
  { icon: '☕', title: 'Feito para você', text: 'Cada bebida é preparada na hora, do seu jeito.' },
  { icon: '♡', title: 'Ambiente acolhedor', text: 'Um espaço para conversar, trabalhar ou só respirar.' },
]
function Benefits() {
  return <section id="sobre" className="bg-espresso py-20 text-cream"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="text-center text-sm font-bold uppercase tracking-[.2em] text-[#e4a987]">Por que Twi Café?</p><h2 className="mx-auto mt-3 max-w-xl text-center font-display text-4xl font-bold sm:text-5xl">Pequenos rituais que deixam o dia mais gostoso.</h2><div className="mt-12 grid gap-5 md:grid-cols-3">{benefits.map(item => <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:bg-white/10"><span className="grid size-12 place-items-center rounded-2xl bg-[#e4a987]/15 text-2xl">{item.icon}</span><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className="mt-2 leading-7 text-cream/65">{item.text}</p></article>)}</div></div></section>
}
export default Benefits

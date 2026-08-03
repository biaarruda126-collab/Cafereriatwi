const testimonials = [
  { name: 'Marina Souza', role: 'Cliente frequente', image: 'https://i.pravatar.cc/100?img=5', text: 'O ambiente é uma delícia e o cappuccino é, sem exagero, o melhor que já tomei.' },
  { name: 'João Pedro', role: 'Trabalha remoto', image: 'https://i.pravatar.cc/100?img=12', text: 'Meu lugar preferido para trabalhar. Café ótimo, wi-fi rápido e atendimento querido.' },
  { name: 'Ana Clara', role: 'Apaixonada por café', image: 'https://i.pravatar.cc/100?img=44', text: 'Dá para sentir o cuidado em cada detalhe, do grão ao jeito de servir.' },
]
function Testimonials() {
  return <section id="avaliacoes" className="bg-[#ead7be]/55 py-20 sm:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="text-center text-sm font-bold uppercase tracking-[.2em] text-terracotta">Quem provou, amou</p><h2 className="mt-3 text-center font-display text-4xl font-bold sm:text-5xl">Café bom é aquele que vira lembrança.</h2><div className="mt-12 grid gap-6 md:grid-cols-3">{testimonials.map(item => <figure key={item.name} className="rounded-3xl bg-cream p-7 shadow-sm"><div className="text-lg tracking-widest text-terracotta">★★★★★</div><blockquote className="mt-5 text-lg leading-8">“{item.text}”</blockquote><figcaption className="mt-6 flex items-center gap-3"><img className="size-11 rounded-full object-cover" src={item.image} alt={item.name} /><div><p className="text-sm font-bold">{item.name}</p><p className="text-xs text-espresso/55">{item.role}</p></div></figcaption></figure>)}</div></div></section>
}
export default Testimonials

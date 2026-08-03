import { useState } from 'react'

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Início', '#inicio'], ['Sobre nós', '#sobre'], ['Cardápio', '#cardapio'], ['Avaliações', '#avaliacoes']]

  return (
    <header className="sticky top-0 z-50 border-b border-[#2e1c16]/8 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#inicio" className="font-display text-2xl font-bold tracking-tight">Twi<span className="text-terracotta">.</span>Café</a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([name, href]) => <a key={name} href={href} className="text-sm font-medium transition hover:text-terracotta">{name}</a>)}
        </div>
        <a href="#cardapio" className="hidden rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-terracotta md:block">Pedir agora</a>
        <button onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-full border border-espresso/15 md:hidden" aria-label="Abrir menu">
          <span className="text-xl">{open ? '×' : '☰'}</span>
        </button>
      </nav>
      {open && <div className="border-t border-espresso/10 bg-cream px-5 pb-5 md:hidden">{links.map(([name, href]) => <a onClick={() => setOpen(false)} key={name} href={href} className="block py-3 text-sm font-medium">{name}</a>)}<a href="#cardapio" className="mt-2 block rounded-full bg-espresso px-5 py-3 text-center text-sm font-semibold text-white">Pedir agora</a></div>}
    </header>
  )
}

export default Header

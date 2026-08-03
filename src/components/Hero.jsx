import { useEffect, useState } from 'react'

const slides = [
  {
    src: 'https://i.pinimg.com/1200x/ab/80/e3/ab80e3d1368bba7eab087f66361ec729.jpg',
    alt: 'Barista preparando café coado',
  },
  {
    src: 'https://i.pinimg.com/736x/fd/52/d5/fd52d573356a91fb613422ebdf1e9904.jpg',
    alt: 'Interior acolhedor de uma cafeteria',
  },
  {
    src: 'https://i.pinimg.com/1200x/61/8a/b3/618ab332aba2f7c6de83bdcf66bf31aa.jpg',
    alt: 'Fachada de uma cafeteria',
  },
  {
    src: 'https://i.pinimg.com/1200x/1c/d9/de/1cd9de367e9efc26f815a3f6f7251797.jpg',
    alt: 'Mesa de cafeteria com café e plantas',
  },
  {
    src: 'https://i.pinimg.com/736x/57/72/32/57723277d42fc6ca3c1ea17968bd9f04.jpg',
    alt: 'Café espresso servido na cafeteria',
  },
]

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="inicio" className="relative bg-cream">
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="relative z-10">
          <p className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[.2em] text-terracotta"><span className="h-px w-8 bg-terracotta" />Café com propósito</p>
          <h1 className="max-w-xl font-display text-5xl leading-[1.04] font-bold tracking-tight sm:text-6xl lg:text-7xl">Todo dia merece um <em className="font-normal text-terracotta">bom café.</em></h1>
          <p className="mt-6 max-w-md text-base leading-7 text-espresso/70 sm:text-lg">Grãos especiais, receitas feitas com carinho e um cantinho preparado para você desacelerar.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#cardapio" className="rounded-full bg-terracotta px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-terracotta/25 transition hover:-translate-y-1 hover:bg-espresso">Ver cardápio</a><a href="#sobre" className="rounded-full border border-espresso/20 px-6 py-3.5 text-sm font-bold transition hover:border-espresso hover:bg-white">Conheça a Twi</a></div>
          <div className="mt-12 flex items-center gap-4"><div className="flex -space-x-3">{['https://i.pravatar.cc/80?img=47','https://i.pravatar.cc/80?img=32','https://i.pravatar.cc/80?img=49'].map(src => <img key={src} src={src} alt="Cliente" className="size-10 rounded-full border-2 border-cream object-cover" />)}</div><p className="text-sm text-espresso/70"><strong className="text-espresso">+2.000 pessoas</strong> já tomaram um café com a gente</p></div>
        </div>
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute -inset-5 -rotate-6 rounded-[3rem] bg-[#ead7be]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl">
            {slides.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            <div className="absolute bottom-5 right-5 flex gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.alt}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Exibir imagem ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${index === activeSlide ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white'}`}
                />
              ))}
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white p-4 shadow-xl sm:left-5"><p className="text-2xl">☕</p><p className="mt-1 text-sm font-bold">Feito na hora</p><p className="text-xs text-espresso/55">do seu jeito</p></div>
        </div>
      </div>
    </section>
  )
}
export default Hero

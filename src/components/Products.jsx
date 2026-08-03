import { useState } from 'react'

const products = [
  { name: 'Cappuccino Twi', text: 'Cremoso, intenso e finalizado com canela.', price: 'R$ 14', image: 'https://i.pinimg.com/1200x/07/c1/aa/07c1aaf68fbbd404178a740e154d5131.jpg' },
  { name: 'Latte de Baunilha', text: 'Espresso, leite vaporizado e toque de baunilha.', price: 'R$ 16', image: 'https://i.pinimg.com/1200x/64/2c/ce/642cce297ec74c0c816f5cfa7cbc13f1.jpg' },
  { name: 'Croissant Artesanal', text: 'Massa folhada, dourada e assada todos os dias.', price: 'R$ 13', image: 'https://i.pinimg.com/736x/7a/88/23/7a8823badff7a2f861212147a7a7be1e.jpg' },
  { name: 'Tostada Caprese', text: 'Pão artesanal, pesto, tomate e muçarela.', price: 'R$ 22', image: 'https://i.pinimg.com/736x/33/87/d7/3387d7877c0b94b25b47bbbde123f5cd.jpg' },
  { name: 'Cookie Triplo Chocolate', text: 'Cookie macio com gotas de chocolate ao leite e meio amargo.', price: 'R$ 10', image: 'https://i.pinimg.com/736x/14/47/91/14479141e76c10acdfdfc8a466259eda.jpg' },
  { name: 'Brownie com Nutella', text: 'Brownie úmido de chocolate com uma generosa camada de Nutella.', price: 'R$ 12', image: 'https://i.pinimg.com/1200x/9e/e8/a3/9ee8a3520b6abeed7f0ddeea57987fcf.jpg' },
  { name: 'Croissant Doce', text: 'Croissant recheado com creme de avelã e morangos.', price: 'R$ 16', image: 'https://i.pinimg.com/736x/4b/9d/30/4b9d308fb03f30323d95feb9d10140f1.jpg' },
  { name: 'Croissant Salgado', text: 'Recheio cremoso de queijo, peito de peru e tomate.', price: 'R$ 17', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80' },
  { name: 'Pão de Queijo', text: 'Porção com seis unidades quentinhas e feitas na casa.', price: 'R$ 11', image: 'https://i.pinimg.com/736x/ed/47/68/ed47688ea331ce5458ad3d962e494490.jpg' },
  { name: 'Cheesecake de Frutas', text: 'Fatia leve de cheesecake com calda de frutas vermelhas.', price: 'R$ 15', image: 'https://i.pinimg.com/736x/91/c7/32/91c732154ff948e08e4cc8e027f6942c.jpg' },
  { name: 'Café Gelado', text: 'Espresso, leite gelado, gelo e um toque de caramelo.', price: 'R$ 15', image: 'https://i.pinimg.com/736x/c9/8d/04/c98d046bf1085bc59f77893bf9779244.jpg' },
  { name: 'Matcha Latte', text: 'Bebida cremosa de matcha, leite e mel.', price: 'R$ 17', image: 'https://i.pinimg.com/736x/71/42/55/7142550d4e59a5051de0792f535fc967.jpg' },
]

function Products() {
  const [showFullMenu, setShowFullMenu] = useState(false)
  const displayedProducts = showFullMenu ? products : products.slice(0, 4)

  return (
    <section id="cardapio" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.2em] text-terracotta">Favoritos da casa</p>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Um cardápio feito<br />para dar água na boca.</h2>
          </div>
          <button
            type="button"
            onClick={() => setShowFullMenu((isOpen) => !isOpen)}
            className="rounded-full border border-espresso/15 px-5 py-3 text-sm font-bold transition hover:bg-espresso hover:text-white"
          >
            {showFullMenu ? 'Mostrar menos opções ↑' : 'Ver cardápio completo →'}
          </button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedProducts.map((product) => (
            <article key={product.name} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-espresso/5 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <img src={product.image} alt={product.name} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-5">
                <div className="flex justify-between gap-2"><h3 className="font-bold">{product.name}</h3><span className="whitespace-nowrap text-sm font-bold text-terracotta">{product.price}</span></div>
                <p className="mt-2 min-h-12 text-sm leading-5 text-espresso/60">{product.text}</p>
                <button type="button" className="mt-4 w-full rounded-xl bg-[#f5ede2] py-2.5 text-sm font-bold transition hover:bg-terracotta hover:text-white">Adicionar</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products

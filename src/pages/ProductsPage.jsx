import { useState } from 'react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import { graphicTees } from '../data/products'

export default function ProductsPage() {
  const { products, setCurrentPage } = useApp()
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const allProducts = [...products, ...graphicTees]

  const categories = ['All', 'Trending', 'Summer', 'Luxury', 'Streetwear', 'New Arrival', 'Graphic Tees']

  const filteredProducts = allProducts.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="px-5 lg:px-20 py-12 lg:py-20 min-h-screen bg-black text-white">
      <div className="flex items-center justify-between mb-8 lg:mb-10 flex-wrap gap-4">
        <div>
          <p className="uppercase text-gray-500 tracking-[0.2em] text-sm mb-2">
            Complete Collection
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold">All Products</h2>
        </div>
        <button
          onClick={() => setCurrentPage('home')}
          className="bg-white text-black px-6 py-3 rounded-full font-semibold"
        >
          Back Home
        </button>
      </div>

      {/* Search */}
      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="🔍 Search products..."
        className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none mb-6 focus:border-white/30 transition"
      />

      {/* Category filters */}
      <div className="flex gap-3 mb-8 lg:mb-10 overflow-x-auto pb-2 -mx-1 px-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 lg:py-3 rounded-full whitespace-nowrap font-medium transition ${
              activeCategory === cat
                ? 'bg-white text-black'
                : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-400">No products found 😔</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

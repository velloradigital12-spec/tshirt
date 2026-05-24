import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function ProductCard({ product }) {
  const { addToCart, openProductDetails, toggleWishlist, isInWishlist } = useApp()
  const wished = isInWishlist(product.id)
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="group relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <div
        className="relative aspect-[3/4] overflow-hidden bg-stone-900 mb-4"
        onClick={() => openProductDetails(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          loading="lazy"
        />

        {/* Wishlist button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleWishlist(product)
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center hover:scale-110 transition opacity-0 group-hover:opacity-100"
          aria-label="Toggle wishlist"
        >
          <span className="text-sm">{wished ? '♥' : '♡'}</span>
        </button>

        {/* Quick add overlay - shows on hover */}
        <div
          className={`absolute inset-x-0 bottom-0 p-3 transition-all duration-500 ${
            hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation()
              addToCart(product)
            }}
            className="w-full bg-stone-50/95 text-stone-900 py-3 text-[10px] uppercase tracking-[0.25em] hover:bg-stone-50 transition-colors backdrop-blur-md"
          >
            Quick Add +
          </button>
        </div>

        {/* Stock indicator */}
        {product.stock <= 5 && (
          <div className="absolute top-3 left-3 z-10 bg-stone-900/80 backdrop-blur-md px-2 py-1 text-[9px] uppercase tracking-[0.25em] text-stone-300 font-mono border border-stone-700/50">
            Only {product.stock} left
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-1">
        <div className="text-[9px] uppercase tracking-[0.3em] text-stone-500 font-mono">
          {product.category}
        </div>
        <h3 className="text-sm lg:text-base text-stone-100 line-clamp-1 group-hover:text-stone-50 transition">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-sm lg:text-base font-serif text-stone-200">{product.price}</p>
          <button
            onClick={() => openProductDetails(product)}
            className="text-[10px] uppercase tracking-[0.25em] text-stone-500 hover:text-stone-200 transition"
          >
            View →
          </button>
        </div>
      </div>
    </div>
  )
}

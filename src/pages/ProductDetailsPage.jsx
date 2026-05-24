import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function ProductDetailsPage() {
  const { selectedProduct, setCurrentPage, addToCart } = useApp()
  const [selectedSize, setSelectedSize] = useState('M')
  const [quantity, setQuantity] = useState(1)

  if (!selectedProduct) {
    return (
      <section className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-gray-400 mb-6">No product selected</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="bg-white text-black px-8 py-4 rounded-full font-bold"
          >
            Back to Products
          </button>
        </div>
      </section>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(selectedProduct)
    }
    alert(`✅ Added ${quantity} × ${selectedProduct.name} (Size: ${selectedSize}) to cart`)
  }

  return (
    <section className="min-h-screen bg-black text-white px-5 lg:px-20 py-12">
      <button
        onClick={() => setCurrentPage('products')}
        className="mb-10 border border-white/10 px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
      >
        ← Back To Products
      </button>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div>
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="w-full h-[400px] lg:h-[750px] object-cover rounded-[30px] lg:rounded-[40px]"
          />
        </div>

        <div>
          <p className="uppercase tracking-[0.2em] text-gray-500 text-sm mb-3">
            {selectedProduct.category || 'Premium Collection'}
          </p>

          <h2 className="text-3xl lg:text-6xl font-black mb-5 leading-tight">
            {selectedProduct.name}
          </h2>

          <p className="text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">
            {selectedProduct.price}
          </p>

          <p className="text-gray-400 leading-relaxed mb-6 lg:mb-8 text-base lg:text-lg">
            Premium oversized streetwear t-shirt crafted with high quality cotton for
            everyday comfort and modern fashion styling. Perfect for casual wear,
            outings, and making a statement.
          </p>

          <div className="mb-6 lg:mb-8">
            <p className="mb-3 font-semibold">Select Size</p>
            <div className="flex gap-3">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 lg:w-14 lg:h-14 rounded-full border transition ${
                    selectedSize === size
                      ? 'bg-white text-black border-white'
                      : 'border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6 lg:mb-8">
            <p className="mb-3 font-semibold">Quantity</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="w-12 h-12 rounded-full border border-white/10 hover:bg-white hover:text-black transition"
              >
                -
              </button>
              <span className="text-2xl font-bold w-10 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((prev) => prev + 1)}
                className="w-12 h-12 rounded-full border border-white/10 hover:bg-white hover:text-black transition"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8 lg:mb-10">
            <button
              onClick={handleAddToCart}
              className="bg-white text-black px-8 lg:px-10 py-4 lg:py-5 rounded-full font-bold hover:scale-105 transition"
            >
              Add To Cart
            </button>
            <button
              onClick={() => setCurrentPage('cart')}
              className="border border-white/10 px-8 lg:px-10 py-4 lg:py-5 rounded-full hover:bg-white hover:text-black transition"
            >
              Go To Cart
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:gap-5">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-4 lg:p-5">
              <p className="text-gray-400 mb-2 text-sm">Availability</p>
              <h3 className="text-lg lg:text-2xl font-bold">
                {selectedProduct.stock > 5 ? 'In Stock' : `Only ${selectedProduct.stock} left`}
              </h3>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-4 lg:p-5">
              <p className="text-gray-400 mb-2 text-sm">Shipping</p>
              <h3 className="text-lg lg:text-2xl font-bold">2-4 Days</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

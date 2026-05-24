import { useApp } from '../context/AppContext'

export default function CartPage() {
  const {
    setCurrentPage,
    groupedCart,
    cartTotal,
    clearCart,
    isUserLoggedIn,
    updateCartQuantity,
    removeFromCart
  } = useApp()

  const proceedCheckout = () => {
    if (!isUserLoggedIn) {
      alert('Please login before placing order')
      setCurrentPage('auth')
      return
    }
    if (groupedCart.length === 0) {
      alert('Your cart is empty')
      return
    }
    setCurrentPage('checkout')
  }

  const tax = Math.floor(cartTotal * 0.18)
  const shipping = 99
  const total = cartTotal + tax + shipping

  return (
    <section className="min-h-screen bg-black text-white px-5 lg:px-20 py-12">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="uppercase text-gray-500 tracking-[0.2em] text-sm mb-2">
            Shopping Cart
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold">Your Cart</h2>
        </div>
        <button
          onClick={() => setCurrentPage('home')}
          className="bg-white text-black px-6 py-3 rounded-full font-semibold"
        >
          Back Home
        </button>
      </div>

      {groupedCart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-2xl text-gray-400 mb-6">Your cart is empty 🛒</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            Shop Now
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-5">
            {groupedCart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 lg:gap-5 bg-white/5 border border-white/10 rounded-3xl p-3 lg:p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 lg:w-28 lg:h-28 object-cover rounded-2xl"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-base lg:text-xl font-bold mb-1 line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">{item.price}</p>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full border border-white/10 hover:bg-white hover:text-black transition"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full border border-white/10 hover:bg-white hover:text-black transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500/20 text-red-400 px-3 py-2 rounded-full text-sm hover:bg-red-500/30 transition"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 lg:p-8 h-fit lg:sticky lg:top-10">
            <h3 className="text-2xl font-bold mb-6">Order Summary</h3>

            <div className="space-y-4 text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (18%)</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between text-2xl font-bold text-white">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={proceedCheckout}
              className="mt-8 w-full bg-white text-black py-4 rounded-full font-bold hover:scale-105 transition duration-300"
            >
              Proceed To Checkout
            </button>

            <button
              onClick={clearCart}
              className="mt-4 w-full border border-white/10 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition duration-300"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

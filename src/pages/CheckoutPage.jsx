import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function CheckoutPage() {
  const { setCurrentPage, groupedCart, cartTotal, placeOrder } = useApp()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('COD')

  const tax = Math.floor(cartTotal * 0.18)
  const shipping = 99
  const total = cartTotal + tax + shipping

  const handlePlaceOrder = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      alert('Please fill all checkout details')
      return
    }
    if (phone.length < 10) {
      alert('Please enter a valid 10-digit phone number')
      return
    }

    const order = placeOrder({
      customerName: name,
      customerPhone: phone,
      shippingAddress: address,
      payment: paymentMethod
    })

    alert(`✅ Order #${order.id} placed successfully via ${paymentMethod}!\nTotal: ₹${order.total}`)
    setCurrentPage('home')
  }

  if (groupedCart.length === 0) {
    return (
      <section className="min-h-screen bg-black text-white px-5 lg:px-20 py-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-gray-400 mb-6">Your cart is empty 🛒</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="bg-white text-black px-8 py-4 rounded-full font-bold"
          >
            Shop Now
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-black text-white px-5 lg:px-20 py-12">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="uppercase text-gray-500 tracking-[0.2em] text-sm mb-2">
            Secure Checkout
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold">Checkout</h2>
        </div>
        <button
          onClick={() => setCurrentPage('cart')}
          className="bg-white text-black px-6 py-3 rounded-full font-semibold"
        >
          Back To Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
        <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 lg:p-8">
          <h3 className="text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">Shipping Details</h3>

          <div className="space-y-5">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name *"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30 transition"
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Phone Number (10 digits) *"
              type="tel"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30 transition"
            />
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Shipping Address *"
              rows="5"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none focus:border-white/30 transition"
            />
          </div>

          <div className="mt-8 lg:mt-10">
            <p className="font-semibold mb-4">Payment Method</p>
            <div className="flex flex-wrap gap-3">
              {['COD', 'UPI', 'Card'].map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`px-6 py-3 rounded-full border transition ${
                    paymentMethod === method
                      ? 'bg-white text-black border-white'
                      : 'border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 lg:p-8 h-fit">
          <h3 className="text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">Order Summary</h3>

          <div className="space-y-4 mb-6 lg:mb-8 max-h-[300px] overflow-y-auto">
            {groupedCart.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex-1 min-w-0 pr-4">
                  <h4 className="font-semibold line-clamp-1">{item.name}</h4>
                  <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                </div>
                <p className="whitespace-nowrap">{item.price}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 text-gray-300 mb-6 border-t border-white/10 pt-4">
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
            <div className="flex justify-between text-xl font-bold text-white border-t border-white/10 pt-3">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-white text-black py-4 rounded-full font-bold hover:scale-105 transition duration-300"
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  )
}

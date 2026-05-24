import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) return
    alert(`Thanks for subscribing! Discount code sent to ${email}`)
    setEmail('')
  }

  return (
    <footer id="contact" className="border-t border-stone-800/50 bg-[#0a0a0a]">
      {/* Newsletter strip */}
      <div className="border-b border-stone-800/50 px-5 lg:px-12 py-12 lg:py-16">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono mb-3">
              Stay in the loop
            </div>
            <h3 className="font-serif text-2xl lg:text-4xl text-stone-100 leading-tight">
              Get 10% off your first order.
            </h3>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-3">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent border border-stone-700 px-5 py-4 text-stone-100 placeholder:text-stone-500 outline-none focus:border-stone-400 transition-colors text-sm"
            />
            <button
              type="submit"
              className="bg-stone-100 text-stone-900 px-6 py-4 text-xs uppercase tracking-[0.2em] hover:bg-stone-300 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="px-5 lg:px-12 py-16 lg:py-20">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          <div className="lg:col-span-2">
            <div className="font-serif text-3xl text-stone-100 mb-4">Vellora Wear</div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Premium streetwear designed in India. Heavyweight cotton, built to last.
            </p>
            <div className="mt-6 text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono">
              Est. 2024 · Noida, India
            </div>
          </div>

          {[
            {
              title: 'Shop',
              links: ['New Arrivals', 'Best Sellers', 'T-Shirts', 'Sale']
            },
            {
              title: 'Support',
              links: ['Contact', 'Shipping', 'Returns', 'Size Guide']
            },
            {
              title: 'Company',
              links: ['About', 'Sustainability', 'Press', 'Careers']
            }
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-stone-300 hover:text-stone-100 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800/50 px-5 lg:px-12 py-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-stone-500 font-mono">
            © 2026 Vellora Wear. All rights reserved.
          </div>
          <div className="flex gap-6 text-stone-400">
            <a href="#" className="hover:text-stone-100 transition-colors">Instagram</a>
            <a href="#" className="hover:text-stone-100 transition-colors">Twitter</a>
            <a href="#" className="hover:text-stone-100 transition-colors">TikTok</a>
            <a href="#" className="hover:text-stone-100 transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

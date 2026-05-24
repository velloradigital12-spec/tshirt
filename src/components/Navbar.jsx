import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { cart, setCurrentPage, isUserLoggedIn, logoutUser } = useApp()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0a]/85 backdrop-blur-2xl border-b border-stone-800/40 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center gap-3 group"
        >
          <div className="font-serif text-xl lg:text-2xl tracking-tight text-stone-100">
            Vellora
          </div>
          <div className="hidden md:block w-px h-5 bg-stone-700" />
          <div className="hidden md:block text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono">
            Wear
          </div>
        </button>

        {/* Center nav */}
        <div className="hidden lg:flex items-center gap-10">
          {[
            { label: 'Shop', page: 'products' },
            { label: 'New', page: 'products' },
            { label: 'Collections', page: 'products' },
            { label: 'About', page: 'home' }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setCurrentPage(item.page)}
              className="text-xs uppercase tracking-[0.2em] text-stone-300 hover:text-stone-100 transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-stone-100 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4 lg:gap-6">
          <button
            onClick={() => (isUserLoggedIn ? logoutUser() : setCurrentPage('auth'))}
            className="hidden md:block text-xs uppercase tracking-[0.2em] text-stone-300 hover:text-stone-100 transition-colors"
          >
            {isUserLoggedIn ? 'Account' : 'Login'}
          </button>

          <button
            onClick={() => setCurrentPage('admin')}
            className="hidden lg:block text-xs uppercase tracking-[0.2em] text-stone-500 hover:text-stone-300 transition-colors"
          >
            Admin
          </button>

          <button
            onClick={() => setCurrentPage('cart')}
            className="group relative flex items-center gap-2 bg-stone-100 text-stone-900 px-4 lg:px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-stone-300 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="hidden sm:inline">Bag</span>
            <span className="font-mono">({cart.length})</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

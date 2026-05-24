import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'

export default function PopupOffers() {
  const { setCurrentPage } = useApp()
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 4000)
    return () => clearTimeout(timer)
  }, [])

  if (!showPopup) return null

  return (
    <div className="fixed left-4 bottom-4 z-50 hidden lg:block animate-fadeIn">
      <div className="relative bg-stone-50 text-stone-900 px-5 py-5 max-w-[260px] shadow-2xl">
        <button
          onClick={() => setShowPopup(false)}
          className="absolute top-2 right-2 text-stone-600 hover:text-stone-900 text-sm w-6 h-6 flex items-center justify-center"
          aria-label="Close"
        >
          ✕
        </button>
        <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono mb-2">
          Limited Offer
        </div>
        <h3 className="font-serif text-2xl mb-2 leading-tight">
          10% OFF
        </h3>
        <p className="text-sm text-stone-700 mb-4 leading-relaxed">
          On all premium oversized tees. Use code <span className="font-mono font-medium">DROP10</span>
        </p>
        <button
          onClick={() => {
            setCurrentPage('products')
            setShowPopup(false)
          }}
          className="w-full bg-stone-900 text-stone-50 px-4 py-3 text-[10px] uppercase tracking-[0.25em] hover:bg-stone-700 transition-colors"
        >
          Claim Now →
        </button>
      </div>
    </div>
  )
}

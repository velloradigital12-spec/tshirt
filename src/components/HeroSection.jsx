import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { useApp } from '../context/AppContext'

// ============================================
// PREMIUM HERO — Maximum WOW Factor
// Features: Custom cursor, magnetic CTA, split text,
// scrolling marquee border, animated counter,
// gradient mesh, clip-path reveal, live ticker
// ============================================

const HERO_LOOKS = [
  {
    id: 1,
    code: 'VW—001',
    name: 'Essential Crew Tee',
    season: 'SS 26',
    price: '₹999',
    salePrice: '₹599',
    color: 'Bone White',
    image: 'https://images.pexels.com/photos/21674910/pexels-photo-21674910.jpeg?auto=compress&cs=tinysrgb&w=1600',
    accent: '#e7e3d8'
  },
  {
    id: 2,
    code: 'VW—002',
    name: 'Japanese Oversized Tee',
    season: 'SS 26',
    price: '₹1599',
    salePrice: '₹1199',
    color: 'Off Black',
    image: 'https://images.unsplash.com/photo-1602488283247-29bf1f5b148a?w=1600&auto=format&fit=crop&q=90',
    accent: '#1a1a1a'
  },
  {
    id: 3,
    code: 'VW—003',
    name: 'Vintage Graphic Tee',
    season: 'SS 26',
    price: '₹1499',
    salePrice: '₹1099',
    color: 'Stone Grey',
    image: 'https://images.unsplash.com/flagged/photo-1556293467-7acc070563ee?w=1600&auto=format&fit=crop&q=90',
    accent: '#8b8378'
  }
]

// Live ticker items
const TICKER_ITEMS = [
  'VW-001 ↑ ₹599 · Bone · 12 in stock',
  'VW-002 ↑ ₹1199 · Off Black · 8 in stock',
  'VW-003 ↑ ₹1099 · Stone · 5 in stock',
  '🔥 NEW DROP every Thursday',
  '⚡ Free shipping on ₹999+',
  '✓ 7-day easy returns',
  '✓ COD available across India'
]

// Animated counter
function Counter({ end, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsInView(true),
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isInView) return
    let startTime
    const targetNum = parseInt(end)
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * targetNum))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, end, duration])

  return <span ref={ref}>{count.toLocaleString('en-IN')}{suffix}</span>
}

// Custom cursor follower
function CustomCursor({ cursorText }) {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 250 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 40)
      cursorY.set(e.clientY - 40)
    }
    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [cursorX, cursorY])

  return (
    <motion.div
      style={{ translateX: cursorXSpring, translateY: cursorYSpring }}
      className="fixed top-0 left-0 w-20 h-20 rounded-full pointer-events-none z-[100] hidden lg:flex items-center justify-center mix-blend-difference"
    >
      <AnimatePresence>
        {cursorText && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="w-20 h-20 rounded-full bg-stone-50 flex items-center justify-center text-stone-900 text-[10px] uppercase tracking-[0.2em] font-mono"
          >
            {cursorText}
          </motion.div>
        )}
      </AnimatePresence>
      {!cursorText && (
        <div className="w-2 h-2 rounded-full bg-stone-50" />
      )}
    </motion.div>
  )
}

// Magnetic button
function MagneticButton({ children, onClick, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const xSpring = useSpring(x, { stiffness: 150, damping: 15 })
  const ySpring = useSpring(y, { stiffness: 150, damping: 15 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * 0.3)
    y.set((e.clientY - centerY) * 0.3)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: xSpring, y: ySpring }}
      className={className}
    >
      {children}
    </motion.button>
  )
}

export default function HeroSection() {
  const { setCurrentPage } = useApp()
  const [activeLook, setActiveLook] = useState(0)
  const [direction, setDirection] = useState(0)
  const [cursorText, setCursorText] = useState('')
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setActiveLook((p) => (p + 1) % HERO_LOOKS.length)
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  const current = HERO_LOOKS[activeLook]

  const goToLook = (idx) => {
    setDirection(idx > activeLook ? 1 : -1)
    setActiveLook(idx)
  }

  // Split text for headline
  const headlineWords = ['Born', 'to', 'stand', 'out.']

  return (
    <>
      <CustomCursor cursorText={cursorText} />

      <section ref={containerRef} className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">

        {/* === SCROLLING TOP BORDER === */}
        <div className="absolute top-16 lg:top-20 left-0 right-0 z-30 border-y border-stone-800/50 overflow-hidden bg-[#0a0a0a]/50 backdrop-blur-md">
          <div className="flex gap-12 whitespace-nowrap animate-marquee py-2">
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="flex items-center gap-12 shrink-0">
                {['VELLORA WEAR', '✦', 'SS 2026 COLLECTION', '✦', 'NEW DROP THURSDAY', '✦', 'MADE IN INDIA', '✦', 'FREE SHIPPING ₹999+', '✦'].map((item, i) => (
                  <span key={i} className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-mono shrink-0">
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* === ANIMATED GRADIENT MESH BACKGROUND === */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-stone-700/10 blur-[120px]"
          />
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 80, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-stone-600/10 blur-[150px]"
          />
        </div>

        {/* === FULL-BLEED IMAGE WITH CLIP-PATH REVEAL === */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={current.id}
              initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.05 }}
              animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
              exit={{ clipPath: 'inset(0 0 100% 0)', scale: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
              onMouseEnter={() => setCursorText('DRAG')}
              onMouseLeave={() => setCursorText('')}
            >
              <img
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* === FILM GRAIN === */}
        <div
          className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
          }}
        />

        {/* === MAIN CONTENT === */}
        <div className="relative z-20 min-h-screen flex flex-col justify-end pt-36 lg:pt-44 pb-32 px-6 lg:px-10">
          <div className="max-w-[1600px] mx-auto w-full">

            {/* Top tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-12 h-px bg-stone-400" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone-300 font-mono">
                Spring / Summer 2026
              </span>
              <div className="flex items-center gap-2 ml-4">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-mono">
                  Live · {HERO_LOOKS.length} Looks
                </span>
              </div>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-8 items-end">

              {/* === LEFT: Split-text headline === */}
              <div className="lg:col-span-7">
                <h1 className="font-serif text-[14vw] lg:text-[8.5vw] xl:text-[7.5vw] leading-[0.88] tracking-tight text-stone-50 mb-6">
                  {/* Line 1: "Born to" */}
                  <div className="overflow-hidden flex gap-4 lg:gap-6 flex-wrap">
                    {['Born', 'to'].map((word, wi) => (
                      <motion.span
                        key={wi}
                        initial={{ y: 150, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.1, delay: 0.2 + wi * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-block"
                        onMouseEnter={() => setCursorText('')}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </div>
                  {/* Line 2: "stand out." */}
                  <div className="overflow-hidden flex gap-4 lg:gap-6 flex-wrap mt-2">
                    {['stand', 'out.'].map((word, wi) => (
                      <motion.span
                        key={wi}
                        initial={{ y: 150, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.1, delay: 0.5 + wi * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-block italic font-light text-stone-200"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </div>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.7 }}
                  className="text-base lg:text-xl text-stone-300 font-light max-w-md leading-relaxed mb-10"
                >
                  Heavyweight cotton, honest construction.
                  <span className="block text-stone-400 mt-2 text-sm lg:text-base">
                    Made in India · Built to outlast trends.
                  </span>
                </motion.p>

                {/* CTAs with magnetic effect */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.7 }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <MagneticButton
                    onClick={() => setCurrentPage('products')}
                    className="group relative bg-stone-50 text-stone-900 px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      Shop the Drop
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M1 8h14m0 0L8 1m7 7l-7 7" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </MagneticButton>

                  <a
                    href="https://wa.me/918750724830?text=Hi%2C%20I%20want%20to%20order"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setCursorText('CHAT')}
                    onMouseLeave={() => setCursorText('')}
                    className="px-8 py-4 text-xs uppercase tracking-[0.25em] text-stone-200 border border-stone-500/50 hover:border-stone-200 hover:bg-stone-50/10 transition-all flex items-center gap-3"
                  >
                    💬 WhatsApp
                  </a>
                </motion.div>

                {/* Animated stats */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2, duration: 0.8 }}
                  className="mt-12 flex items-center gap-8 lg:gap-12"
                >
                  <div>
                    <div className="font-serif text-2xl lg:text-3xl text-stone-100">
                      <Counter end="10000" suffix="+" />
                    </div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-stone-500 font-mono mt-1">
                      Customers
                    </div>
                  </div>
                  <div className="h-12 w-px bg-stone-700" />
                  <div>
                    <div className="font-serif text-2xl lg:text-3xl text-stone-100">
                      <Counter end="30" suffix="+" />
                    </div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-stone-500 font-mono mt-1">
                      Designs
                    </div>
                  </div>
                  <div className="h-12 w-px bg-stone-700" />
                  <div>
                    <div className="font-serif text-2xl lg:text-3xl text-stone-100 flex items-center gap-1">
                      4.9<span className="text-amber-200 text-sm">★</span>
                    </div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-stone-500 font-mono mt-1">
                      Rating
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* === RIGHT: Floating product info card === */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="lg:col-span-4 lg:col-start-9 lg:ml-auto w-full max-w-sm"
                onMouseEnter={() => setCursorText('VIEW')}
                onMouseLeave={() => setCursorText('')}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                    className="bg-stone-50/[0.04] backdrop-blur-2xl border border-stone-50/10 p-6 lg:p-7"
                  >
                    <div className="flex items-start justify-between mb-6 pb-6 border-b border-stone-50/10">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-mono mb-1">
                          {current.code}
                        </div>
                        <div className="font-serif text-2xl text-stone-50">{current.name}</div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="text-amber-200 text-xs mb-1">★★★★★</div>
                        <div className="text-[10px] text-stone-500 font-mono">2.3k</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-stone-50/10">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono mb-1.5">
                          Price
                        </div>
                        <div className="font-serif text-xl text-stone-50">
                          {current.salePrice}
                          <span className="text-stone-500 text-xs ml-2 line-through font-sans">{current.price}</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono mb-1.5">
                          Color
                        </div>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded-full border border-stone-50/20"
                            style={{ background: current.accent }}
                          />
                          <span className="text-stone-200 text-sm">{current.color}</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono mb-1.5">
                          Fabric
                        </div>
                        <div className="text-stone-200 text-sm">240 GSM</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono mb-1.5">
                          Sizes
                        </div>
                        <div className="text-stone-200 text-sm font-mono">S · M · L · XL</div>
                      </div>
                    </div>

                    <button
                      onClick={() => setCurrentPage('products')}
                      className="w-full bg-stone-50 text-stone-900 py-3.5 text-[10px] uppercase tracking-[0.3em] hover:bg-stone-200 transition-colors flex items-center justify-center gap-3 group"
                    >
                      Quick View
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* === LOOK SELECTOR === */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.7 }}
              className="mt-12 lg:mt-16 flex items-end justify-between gap-6 flex-wrap"
            >
              <div className="flex items-center gap-4">
                <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono hidden md:block">
                  Looks /
                </div>
                {HERO_LOOKS.map((look, i) => (
                  <button
                    key={look.id}
                    onClick={() => goToLook(i)}
                    onMouseEnter={() => setCursorText('VIEW')}
                    onMouseLeave={() => setCursorText('')}
                    className={`group relative transition-all duration-500 ${
                      activeLook === i ? 'w-24 lg:w-32' : 'w-16 lg:w-20 opacity-40 hover:opacity-70'
                    }`}
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-stone-900">
                      <img
                        src={look.image}
                        alt={look.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                    </div>
                    {activeLook === i && (
                      <motion.div
                        layoutId="active-look-line"
                        className="absolute -bottom-2 left-0 right-0 h-px bg-stone-50"
                      />
                    )}
                    <div className="mt-2 text-[9px] uppercase tracking-[0.25em] text-stone-500 font-mono">
                      {look.code}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-6">
                <button
                  onClick={() => goToLook(activeLook === 0 ? HERO_LOOKS.length - 1 : activeLook - 1)}
                  className="w-10 h-10 rounded-full border border-stone-500/50 hover:border-stone-200 hover:bg-stone-50/10 transition flex items-center justify-center text-stone-200"
                >
                  ←
                </button>
                <div className="font-serif text-3xl text-stone-50">
                  <span>{String(activeLook + 1).padStart(2, '0')}</span>
                  <span className="text-stone-500 text-lg mx-2">/</span>
                  <span className="text-stone-500 text-lg">{String(HERO_LOOKS.length).padStart(2, '0')}</span>
                </div>
                <button
                  onClick={() => goToLook((activeLook + 1) % HERO_LOOKS.length)}
                  className="w-10 h-10 rounded-full border border-stone-500/50 hover:border-stone-200 hover:bg-stone-50/10 transition flex items-center justify-center text-stone-200"
                >
                  →
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* === LIVE TICKER (Bottom of hero) === */}
        <div className="absolute bottom-0 left-0 right-0 z-30 border-t border-stone-800/50 bg-[#0a0a0a]/80 backdrop-blur-md overflow-hidden">
          <div className="flex gap-8 whitespace-nowrap animate-marquee py-3">
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className="flex items-center gap-8 shrink-0">
                {TICKER_ITEMS.map((item, i) => (
                  <span key={i} className="text-[10px] uppercase tracking-[0.25em] text-stone-400 font-mono shrink-0 flex items-center gap-3">
                    {item}
                    <span className="text-stone-700">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

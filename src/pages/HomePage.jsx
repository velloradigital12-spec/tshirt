import { useApp } from '../context/AppContext'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'
import PopupOffers from '../components/PopupOffers'
import { graphicTees } from '../data/products'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function HomePage() {
  const { products, setCurrentPage } = useApp()
  const trendingProducts = products.filter((p) => p.category === 'Trending').slice(0, 4)

  return (
    <div className="bg-[#0a0a0a] text-stone-100">
      <PopupOffers />
      <Navbar />
      <HeroSection />

      {/* === Scrolling Marquee === */}
      <div className="border-y border-stone-800/50 py-5 overflow-hidden bg-[#0a0a0a]">
        <div className="flex gap-12 whitespace-nowrap animate-marquee">
          {[...Array(3)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-12 shrink-0">
              {['NEW DROP · SS26', 'FREE SHIPPING ON ₹999+', 'COD AVAILABLE', 'HEAVYWEIGHT 240 GSM', 'MADE IN INDIA', '7-DAY EASY RETURNS'].map((item, i) => (
                <div key={i} className="flex items-center gap-12 shrink-0">
                  <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-mono">
                    {item}
                  </span>
                  <span className="text-stone-700">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* === Stats === */}
      <section className="border-b border-stone-800/50 grid grid-cols-2 lg:grid-cols-4">
        {[
          ['10K+', 'Happy Customers'],
          ['30+', 'Premium Designs'],
          ['4.9', 'Avg Rating'],
          ['24/7', 'Support']
        ].map(([value, label], i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={`px-6 py-12 text-center border-stone-800/50 ${
              i !== 1 && i !== 3 ? 'border-r' : ''
            } ${i < 2 ? 'border-b lg:border-b-0' : ''} lg:border-r last:lg:border-r-0`}
          >
            <div className="font-serif text-4xl lg:text-6xl text-stone-100 mb-3">
              {value}
              {i === 2 && <span className="text-amber-200 ml-1">★</span>}
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono">
              {label}
            </div>
          </motion.div>
        ))}
      </section>

      {/* === Featured Products === */}
      <section id="products" className="px-5 lg:px-12 py-20 lg:py-32">
        <div className="flex items-end justify-between mb-14 lg:mb-16 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-px bg-stone-500" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono">
                New Arrivals
              </span>
            </div>
            <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-stone-100 leading-[0.95]">
              Featured <br /><span className="italic font-light text-stone-400">drops.</span>
            </h2>
          </div>
          <button
            onClick={() => setCurrentPage('products')}
            className="group text-xs uppercase tracking-[0.25em] text-stone-300 border border-stone-700 hover:border-stone-300 hover:text-stone-50 px-7 py-4 transition-all flex items-center gap-3"
          >
            View All
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {trendingProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* === Editorial Lookbook === */}
      <section className="bg-[#0d0d0d] py-20 lg:py-32 border-y border-stone-800/50">
        <div className="px-5 lg:px-12 mb-14 lg:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-stone-500" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono">
              The Lookbook
            </span>
          </div>
          <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-stone-100 leading-[0.95]">
            Shop by <span className="italic font-light text-stone-400">collection.</span>
          </h2>
        </div>

        <div className="px-5 lg:px-12 grid lg:grid-cols-3 gap-4 lg:gap-6">
          {[
            {
              num: '01',
              title: 'Trending Now',
              tag: 'Best Sellers',
              image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=85'
            },
            {
              num: '02',
              title: 'Summer Edit',
              tag: 'Lightweight',
              image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&auto=format&fit=crop&q=85'
            },
            {
              num: '03',
              title: 'Premium Tier',
              tag: 'Limited Run',
              image: 'https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?w=900&auto=format&fit=crop&q=85'
            }
          ].map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              onClick={() => setCurrentPage('products')}
              className="relative overflow-hidden group h-[400px] lg:h-[600px] cursor-pointer"
            >
              <img
                src={section.image}
                alt={section.title}
                className="absolute inset-0 w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] text-stone-300 font-mono">
                  {section.tag}
                </span>
                <span className="font-serif text-3xl text-stone-200">{section.num}</span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <h3 className="font-serif text-3xl lg:text-4xl text-stone-50 mb-4 group-hover:-translate-y-1 transition-transform duration-500">
                  {section.title}
                </h3>
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-stone-300 font-mono">
                  <span>Explore Collection</span>
                  <div className="w-0 group-hover:w-8 h-px bg-stone-300 transition-all duration-500" />
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* === HORIZONTAL SCROLL — Summer Drop === */}
      <HorizontalScrollSection />

      {/* === Graphic Tees Section === */}
      <section className="px-5 lg:px-12 py-20 lg:py-32">
        <div className="flex items-end justify-between mb-14 lg:mb-16 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-px bg-stone-500" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono">
                Limited Edition
              </span>
            </div>
            <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-stone-100 leading-[0.95]">
              Graphic <span className="italic font-light text-stone-400">tees.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {graphicTees.slice(0, 8).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.6 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* === Brand Quote Section === */}
      <section className="px-5 lg:px-12 py-24 lg:py-40 bg-[#0d0d0d] border-y border-stone-800/50 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center relative z-10"
        >
          <div className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono mb-8">
            Our Promise
          </div>
          <h2 className="font-serif text-3xl lg:text-6xl leading-[1.15] tracking-tight text-stone-100 mb-12">
            <span className="italic font-light text-stone-400">"</span>
            Heavyweight cotton, double-stitched seams,<br className="hidden lg:block" />
            and designs built to outlast trends.
            <span className="italic font-light text-stone-400">"</span>
          </h2>
          <div className="flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono">
            <div className="w-10 h-px bg-stone-700" />
            <span>Vellora Wear · Est. 2024</span>
            <div className="w-10 h-px bg-stone-700" />
          </div>
        </motion.div>
      </section>

      {/* === EDITORIAL STORY — Parallax === */}
      <EditorialStorySection />

      {/* === Final CTA === */}
      <section className="px-5 lg:px-12 py-20 lg:py-28">
        <div className="border border-stone-800 p-10 lg:p-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden group hover:border-stone-600 transition-colors">
          <div className="relative z-10">
            <div className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono mb-4">
              Limited Time
            </div>
            <h2 className="font-serif text-4xl lg:text-6xl text-stone-100 mb-4 leading-[0.95]">
              10% off your<br />
              <span className="italic font-light text-stone-400">first order.</span>
            </h2>
            <p className="text-stone-400 text-sm lg:text-base max-w-md">
              Subscribe to our newsletter and receive your discount instantly. New drops every Thursday.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('products')}
            className="bg-stone-50 text-stone-900 px-10 py-5 text-xs uppercase tracking-[0.25em] hover:bg-stone-200 transition-colors flex items-center gap-3 group/btn relative z-10"
          >
            Shop Now
            <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}

/* ============================================
   HORIZONTAL SCROLL SECTION
   Like Apple / Awwwards-style scroll experience
   ============================================ */
function HorizontalScrollSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  // Move cards horizontally as user scrolls
  const x = useTransform(scrollYProgress, [0, 1], ['10%', '-65%'])

  const summerDrops = [
    {
      id: 's1',
      tag: 'Drop 01',
      title: 'Sun Bleached',
      price: '₹799',
      image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=900&auto=format&fit=crop&q=85'
    },
    {
      id: 's2',
      tag: 'Drop 02',
      title: 'Linen Series',
      price: '₹1299',
      image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=900&auto=format&fit=crop&q=85'
    },
    {
      id: 's3',
      tag: 'Drop 03',
      title: 'Coastal Tee',
      price: '₹899',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900&auto=format&fit=crop&q=85'
    },
    {
      id: 's4',
      tag: 'Drop 04',
      title: 'Resort Classic',
      price: '₹999',
      image: 'https://images.unsplash.com/photo-1495385794356-15371f348c31?w=900&auto=format&fit=crop&q=85'
    },
    {
      id: 's5',
      tag: 'Drop 05',
      title: 'Vintage Wash',
      price: '₹1199',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&auto=format&fit=crop&q=85'
    }
  ]

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#0a0a0a]">
      {/* Sticky container - pins content while scrolling */}
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Section header */}
        <div className="px-5 lg:px-12 mb-12 lg:mb-16">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-px bg-stone-500" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono">
                  Summer / SS 26
                </span>
              </div>
              <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-stone-100 leading-[0.95]">
                The Summer <span className="italic font-light text-stone-400">drop.</span>
              </h2>
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono">
              ← Scroll to explore →
            </div>
          </div>
        </div>

        {/* Horizontal cards */}
        <motion.div
          style={{ x }}
          className="flex gap-6 lg:gap-8 pl-5 lg:pl-12 will-change-transform"
        >
          {summerDrops.map((item, i) => (
            <div
              key={item.id}
              className="group relative shrink-0 w-[75vw] lg:w-[45vw] xl:w-[35vw] aspect-[3/4] overflow-hidden cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Top tag */}
              <div className="absolute top-5 left-5 right-5 flex items-start justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] text-stone-200 font-mono bg-black/30 backdrop-blur-md px-3 py-1.5 border border-white/10">
                  {item.tag}
                </span>
                <span className="font-serif text-3xl text-stone-100">
                  0{i + 1}
                </span>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl lg:text-4xl text-stone-50 mb-2 group-hover:-translate-y-1 transition-transform duration-500">
                      {item.title}
                    </h3>
                    <p className="text-sm font-mono text-stone-300">{item.price}</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-12 h-12 rounded-full bg-stone-50 text-stone-900 flex items-center justify-center">
                      →
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll progress indicator */}
        <div className="px-5 lg:px-12 mt-12 flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-mono">
            Scroll Progress
          </span>
          <div className="flex-1 h-px bg-stone-800 relative overflow-hidden">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
              className="absolute inset-0 bg-stone-300"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   EDITORIAL STORY SECTION — Parallax Image
   ============================================ */
function EditorialStorySection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden bg-[#0a0a0a]">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 px-5 lg:px-12 items-center">
        {/* LEFT — Big image with parallax */}
        <div className="lg:col-span-7 relative h-[500px] lg:h-[700px] overflow-hidden">
          <motion.div
            style={{ y: imageY }}
            className="absolute inset-0 -top-[15%] -bottom-[15%]"
          >
            <img
              src="https://images.unsplash.com/photo-1554568218-0f1715e72254?w=1400&auto=format&fit=crop&q=85"
              alt="Editorial story"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
          </motion.div>

          {/* Floating label */}
          <div className="absolute top-6 left-6 z-10 bg-black/40 backdrop-blur-md px-4 py-2 border border-white/10">
            <span className="text-[10px] uppercase tracking-[0.3em] text-stone-200 font-mono">
              Editorial / SS 26
            </span>
          </div>

          {/* Bottom number */}
          <div className="absolute bottom-6 right-6 z-10 font-serif text-6xl lg:text-8xl text-stone-50/80">
            04
          </div>
        </div>

        {/* RIGHT — Text content */}
        <motion.div style={{ y: textY }} className="lg:col-span-5 lg:pl-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-px bg-stone-500" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-mono">
              The Story
            </span>
          </div>

          <h2 className="font-serif text-5xl lg:text-7xl tracking-tight text-stone-100 leading-[0.95] mb-8">
            Crafted in <br />
            <span className="italic font-light text-stone-400">India.</span>
          </h2>

          <p className="text-stone-400 leading-relaxed mb-6">
            Every Vellora piece begins in our Delhi atelier. We source
            heavyweight cotton from Tamil Nadu mills, knit it locally, and
            hand-finish every seam.
          </p>

          <p className="text-stone-400 leading-relaxed mb-10">
            No fast fashion. No mass production. Just small batches of premium
            essentials, made to last decades — not seasons.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-10 pb-10 border-b border-stone-800">
            <div>
              <div className="font-serif text-3xl text-stone-100 mb-1">100%</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-mono">
                Cotton
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl text-stone-100 mb-1">240</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-mono">
                GSM
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl text-stone-100 mb-1">14</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-mono">
                Artisans
              </div>
            </div>
          </div>

          <button className="group flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-stone-200 hover:text-stone-50 transition">
            <span>Read Our Story</span>
            <div className="w-12 h-px bg-stone-500 group-hover:w-16 transition-all" />
            <span>→</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}

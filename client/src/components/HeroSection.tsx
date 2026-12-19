'use client'
import { AnimatePresence } from 'motion/react'
import React, { useEffect, useRef, useState } from 'react'
import { motion } from "motion/react"
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

const slides = [
  {
    id: 1,
    badge: "FARM TO DOORSTEP",
    headline: "Fresh groceries,\ndelivered in 10 mins.",
    sub: "Handpicked produce, trusted local farms, and lightning-fast delivery — all in one place.",
    cta: "Shop Now",
    ctaHref: "#products",
    bg: "https://plus.unsplash.com/premium_photo-1663012860167-220d9d9c8aca?q=80&w=1740&auto=format&fit=crop",
    accent: "#4ade80",
  },
  {
    id: 2,
    badge: "GUARANTEED FRESHNESS",
    headline: "Organic produce\nyou can trust.",
    sub: "Every item is sourced fresh daily. No preservatives, no compromise.",
    cta: "Explore Now",
    ctaHref: "#products",
    bg: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1740&auto=format&fit=crop",
    accent: "#facc15",
  },
  {
    id: 3,
    badge: "10-MINUTE DELIVERY",
    headline: "Your essentials,\nalways on time.",
    sub: "Track your order live and get real-time updates as it reaches your door.",
    cta: "Order Now",
    ctaHref: "#products",
    bg: "https://images.unsplash.com/photo-1683553170878-049f180627b0?q=80&w=1450&auto=format&fit=crop",
    accent: "#60a5fa",
  },
]

function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
  }

  useEffect(() => {
    if (!paused) startTimer()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [paused])

  const goTo = (index: number) => {
    if (timerRef.current) clearInterval(timerRef.current)
    setCurrent(index)
    if (!paused) startTimer()
  }

  const slide = slides[current]

  return (
    <section
      className="relative w-full mt-16 overflow-hidden"
      style={{ minHeight: "92vh" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background images */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.bg}
            fill
            alt="hero background"
            priority
            className="object-cover"
            sizes="100vw"
          />
          {/* gradient overlay — left-heavy for text legibility, right keeps image visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
          {/* subtle bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full min-h-[92vh] px-6 sm:px-12 md:px-20 max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id + "-content"}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            {/* Badge */}
            <span
              className="inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full border"
              style={{ color: slide.accent, borderColor: slide.accent + "60", background: slide.accent + "18" }}
            >
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: slide.accent }} />
              {slide.badge}
            </span>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight whitespace-pre-line drop-shadow-xl">
              {slide.headline}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-white/75 max-w-lg leading-relaxed">
              {slide.sub}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mt-2">
              <Link href={slide.ctaHref}>
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm shadow-lg transition-all duration-200"
                  style={{ background: slide.accent, color: "#0f1912" }}
                >
                  {slide.cta}
                </motion.span>
              </Link>
              <Link href="#categories">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm border border-white/40 text-white hover:bg-white/10 transition-all duration-200"
                >
                  Browse Categories
                </motion.span>
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mt-4">
              {[
                { label: "Products", value: "500+" },
                { label: "Delivery", value: "10 min" },
                { label: "Happy Customers", value: "50K+" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-xl font-extrabold text-white">{s.value}</span>
                  <span className="text-xs text-white/55 tracking-wide uppercase">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
        {slides.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-400 ${i === current ? "w-8 bg-white" : "w-2 bg-white/40"}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-1 text-white/50 text-xs tracking-widest"
      >
        <span>SCROLL</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  )
}

export default HeroSection

'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { Search, ShoppingCart, User, X, Menu } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function PublicNav() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) router.push(`/?q=${encodeURIComponent(search.trim())}`)
    setSearchOpen(false)
    setSearch('')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">

      {/* ── Main nav ── */}
      <nav className="w-full bg-[#faf8f3] border-b border-[#e8e2d5] flex items-center justify-between h-16 px-6 md:px-10">

        {/* LEFT — nav links */}
        <div className="flex items-center gap-6">
          {/* Mobile hamburger */}
          <button className="md:hidden" onClick={() => setMenuOpen(p => !p)}>
            <Menu className="w-5 h-5 text-gray-700" />
          </button>

          <nav className="hidden md:flex items-center gap-7">
            <Link href="#categories" className="text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors">
              Categories
            </Link>
            <Link href="#products" className="text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors">
              Products
            </Link>
            <Link href="/register" className="text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors">
              Register
            </Link>
          </nav>
        </div>

        {/* CENTER — brand */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 text-xl sm:text-2xl font-extrabold tracking-[0.08em] uppercase text-gray-900 hover:opacity-80 transition-opacity whitespace-nowrap"
        >
          KwickKart
        </Link>

        {/* RIGHT — search + auth buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSearchOpen(p => !p)}
            className="text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Cart icon (disabled, nudges to sign in) */}
          <Link href="/login" className="relative text-gray-600 hover:text-gray-900 transition-colors" aria-label="Cart">
            <ShoppingCart className="w-5 h-5" />
          </Link>

          {/* Sign in */}
          <Link
            href="/login"
            className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-gray-700 hover:text-gray-900 border border-gray-300 hover:border-gray-500 px-4 py-1.5 rounded-full transition-all"
          >
            <User className="w-3.5 h-3.5" />
            Sign In
          </Link>

          {/* Get Started (CTA) */}
          <Link
            href="/register"
            className="hidden sm:block text-[11px] font-bold tracking-[0.1em] uppercase bg-[#4a7c59] hover:bg-[#3d6849] text-white px-4 py-1.5 rounded-full transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── Expanding search bar ── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-[#faf8f3] border-b border-[#e8e2d5]"
          >
            <form onSubmit={handleSearch} className="flex items-center gap-3 px-6 md:px-10 py-3 max-w-2xl mx-auto w-full">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search groceries..."
                className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
              />
              <button type="button" onClick={() => { setSearchOpen(false); setSearch('') }}>
                <X className="w-4 h-4 text-gray-400 hover:text-gray-700" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#faf8f3] border-b border-[#e8e2d5] px-6 py-4 flex flex-col gap-3"
          >
            <Link href="#categories" onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-gray-700">Categories</Link>
            <Link href="#products"   onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-gray-700">Products</Link>
            <Link href="/register"   onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-gray-700">Register</Link>
            <div className="flex gap-3 pt-2 border-t border-gray-200">
              <Link href="/login"    className="flex-1 text-center text-sm font-bold border border-gray-300 py-2 rounded-full text-gray-700">Sign In</Link>
              <Link href="/register" className="flex-1 text-center text-sm font-bold bg-[#4a7c59] text-white py-2 rounded-full">Get Started</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}

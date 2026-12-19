'use client'
import { Boxes, ClipboardCheck, LogOut, Menu, Package, PlusCircle, Search, ShoppingCart, User, X } from 'lucide-react'
import Link from 'next/link'
import React, { FormEvent, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { signOut } from 'next-auth/react'
import { createPortal } from 'react-dom'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import { useRouter } from 'next/navigation'

interface IUser {
    _id?: string
    name: string
    email: string
    password?: string
    mobile?: string
    role: "user" | "deliveryBoy" | "admin"
    image?: string
}

function Nav({ user }: { user: IUser }) {
    const [open, setOpen] = useState(false)
    const profileDropDown = useRef<HTMLDivElement>(null)
    const [searchBarOpen, setSearchBarOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const { cartData } = useSelector((state: RootState) => state.cart)
    const [search, setSearch] = useState("")
    const router = useRouter()

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (profileDropDown.current && !profileDropDown.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleSearch = (e: FormEvent) => {
        e.preventDefault()
        const query = search.trim()
        if (!query) return router.push("/")
        router.push(`/?q=${encodeURIComponent(query)}`)
        setSearch("")
        setSearchBarOpen(false)
    }

    // Admin mobile sidebar
    const sideBar = menuOpen ? createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100 }}
                transition={{ type: "spring", stiffness: 100, damping: 14 }}
                className='fixed top-0 left-0 h-full w-[75%] sm:w-[60%] z-[9999]
                  bg-gradient-to-b from-green-800/95 via-green-700/90 to-green-900/95
                  backdrop-blur-xl border-r border-green-400/20
                  flex flex-col p-6 text-white'
            >
                <div className='flex justify-between items-center mb-4'>
                    <span className='font-extrabold text-xl tracking-widest uppercase text-white/90'>KwickKart</span>
                    <button onClick={() => setMenuOpen(false)}>
                        <X className='w-6 h-6 text-white/70 hover:text-white' />
                    </button>
                </div>
                <div className='flex items-center gap-3 p-3 rounded-xl bg-white/10'>
                    <div className='relative w-10 h-10 rounded-full overflow-hidden border border-green-400/60'>
                        {user.image ? <Image src={user.image} alt='user' fill className='object-cover' /> : <User className='w-5 h-5 m-auto text-white' />}
                    </div>
                    <div>
                        <p className='font-semibold text-sm'>{user.name}</p>
                        <p className='text-xs text-green-200 capitalize'>{user.role}</p>
                    </div>
                </div>
                <div className='flex flex-col gap-2 mt-6 font-medium text-sm'>
                    <Link href="/admin/add-grocery" className='flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-all' onClick={() => setMenuOpen(false)}><PlusCircle className='w-4 h-4' /> Add Grocery</Link>
                    <Link href="/admin/view-grocery" className='flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-all' onClick={() => setMenuOpen(false)}><Boxes className='w-4 h-4' /> View Grocery</Link>
                    <Link href="/admin/manage-orders" className='flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-all' onClick={() => setMenuOpen(false)}><ClipboardCheck className='w-4 h-4' /> Manage Orders</Link>
                </div>
                <div className='mt-auto border-t border-white/20 pt-4'>
                    <button className='flex items-center gap-2 text-red-300 text-sm font-medium hover:bg-red-500/10 p-3 rounded-lg w-full transition'
                        onClick={() => signOut({ callbackUrl: "/" })}>
                        <LogOut className='w-4 h-4' /> Logout
                    </button>
                </div>
            </motion.div>
        </AnimatePresence>,
        document.body
    ) : null

    return (
        <header className='fixed top-0 left-0 right-0 z-50 flex flex-col'>

            {/* ── Main nav bar ── */}
            <nav className='w-full bg-[#faf8f3] border-b border-[#e8e2d5] flex items-center justify-between h-16 px-6 md:px-10'>

                {/* LEFT — nav links (desktop) / hamburger (mobile) */}
                <div className='flex items-center gap-6'>
                    {/* Mobile hamburger for admin */}
                    {user.role === "admin" && (
                        <button className='md:hidden' onClick={() => setMenuOpen(true)}>
                            <Menu className='w-5 h-5 text-gray-700' />
                        </button>
                    )}

                    {user.role === "user" && (
                        <>
                            {/* Mobile hamburger placeholder for spacing — search used instead */}
                            <nav className='hidden md:flex items-center gap-7'>
                                <Link href="/" className='text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors'>
                                    Shop All
                                </Link>
                                <Link href="#categories" className='text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors'>
                                    Categories
                                </Link>
                                <Link href="/user/my-orders" className='text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors'>
                                    My Orders
                                </Link>
                            </nav>
                        </>
                    )}

                    {user.role === "admin" && (
                        <nav className='hidden md:flex items-center gap-7'>
                            <Link href="/admin/add-grocery" className='text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors'>
                                Add Grocery
                            </Link>
                            <Link href="/admin/view-grocery" className='text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors'>
                                View Grocery
                            </Link>
                            <Link href="/admin/manage-orders" className='text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors'>
                                Manage Orders
                            </Link>
                        </nav>
                    )}

                    {user.role === "deliveryBoy" && (
                        <nav className='hidden md:flex items-center gap-7'>
                            <Link href="/" className='text-[11px] font-semibold tracking-[0.12em] uppercase text-gray-600 hover:text-gray-900 transition-colors'>
                                Dashboard
                            </Link>
                        </nav>
                    )}
                </div>

                {/* CENTER — Brand name */}
                <Link
                    href="/"
                    className='absolute left-1/2 -translate-x-1/2 text-xl sm:text-2xl font-extrabold tracking-[0.08em] uppercase text-gray-900 hover:opacity-80 transition-opacity whitespace-nowrap'
                >
                    KwickKart
                </Link>

                {/* RIGHT — icons */}
                <div className='flex items-center gap-4'>

                    {/* Search icon (all roles) */}
                    <button
                        onClick={() => setSearchBarOpen(prev => !prev)}
                        className='text-gray-600 hover:text-gray-900 transition-colors'
                        aria-label='Search'
                    >
                        <Search className='w-5 h-5' />
                    </button>

                    {/* Cart icon (user only) */}
                    {user.role === "user" && (
                        <Link href="/user/cart" className='relative text-gray-600 hover:text-gray-900 transition-colors' aria-label='Cart'>
                            <ShoppingCart className='w-5 h-5' />
                            {cartData.length > 0 && (
                                <span className='absolute -top-1.5 -right-1.5 bg-[#4a7c59] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold'>
                                    {cartData.length}
                                </span>
                            )}
                        </Link>
                    )}

                    {/* Profile dropdown */}
                    <div className='relative' ref={profileDropDown}>
                        <button
                            onClick={() => setOpen(prev => !prev)}
                            className='text-gray-600 hover:text-gray-900 transition-colors'
                            aria-label='Account'
                        >
                            {user.image
                                ? <div className='w-7 h-7 rounded-full overflow-hidden relative'><Image src={user.image} alt='user' fill className='object-cover' /></div>
                                : <User className='w-5 h-5' />
                            }
                        </button>

                        <AnimatePresence>
                            {open && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                                    transition={{ duration: 0.2 }}
                                    className='absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-lg border border-gray-100 p-2 z-[999]'
                                >
                                    <div className='px-3 py-2 border-b border-gray-100 mb-1'>
                                        <p className='text-sm font-semibold text-gray-800 truncate'>{user.name}</p>
                                        <p className='text-xs text-gray-400 capitalize'>{user.role}</p>
                                    </div>
                                    {user.role === "user" && (
                                        <Link href="/user/my-orders"
                                            className='flex items-center gap-2 px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition'
                                            onClick={() => setOpen(false)}>
                                            <Package className='w-4 h-4 text-[#4a7c59]' /> My Orders
                                        </Link>
                                    )}
                                    <button
                                        className='flex items-center gap-2 w-full px-3 py-2.5 text-sm text-gray-700 hover:bg-red-50 rounded-lg transition'
                                        onClick={() => { setOpen(false); signOut({ callbackUrl: "/login" }) }}
                                    >
                                        <LogOut className='w-4 h-4 text-red-500' /> Log Out
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </nav>

            {/* ── Expanding search bar (slides down below nav) ── */}
            <AnimatePresence>
                {searchBarOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className='overflow-hidden bg-[#faf8f3] border-b border-[#e8e2d5]'
                    >
                        <form onSubmit={handleSearch} className='flex items-center gap-3 px-6 md:px-10 py-3 max-w-2xl mx-auto w-full'>
                            <Search className='w-4 h-4 text-gray-400 shrink-0' />
                            <input
                                autoFocus
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder='Search groceries...'
                                className='flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400'
                            />
                            <button type="button" onClick={() => { setSearchBarOpen(false); setSearch("") }}>
                                <X className='w-4 h-4 text-gray-400 hover:text-gray-700' />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {sideBar}
        </header>
    )
}

export default Nav

'use client'
import React, { useState } from 'react'
import { motion } from "motion/react"
import Image from 'next/image'
import googleImage from "@/assets/google.png"
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { EyeIcon, EyeOff, Loader2, ArrowLeft } from 'lucide-react'

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setErrorMsg(null)
        try {
            const res = await signIn("credentials", {
                redirect: false,
                email,
                password,
            })
            if (res?.error) {
                setErrorMsg(res.error)
            } else {
                router.push("/")
            }
        } catch (error: any) {
            setErrorMsg("Login failed. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    const formValidation = email !== "" && password !== ""

    return (
        <div className='flex min-h-screen bg-[#16141e] font-sans'>
            {/* Left Image Section */}
            <div className='hidden lg:flex lg:w-[45%] xl:w-1/2 relative'>
                <Image
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2070&auto=format&fit=crop"
                    fill
                    className="object-cover"
                    alt="Food delivery"
                    sizes="(max-width: 1024px) 0vw, (max-width: 1280px) 45vw, 50vw"
                    priority
                />
                <div className='absolute inset-0 bg-black/30'></div>
                <div className="absolute inset-0 flex flex-col justify-end p-16 bg-gradient-to-t from-black/80 to-transparent">
                    <h2 className="text-4xl xl:text-5xl font-semibold text-white mb-3">Welcome Back,</h2>
                    <h2 className="text-4xl xl:text-5xl font-semibold text-white">Log in to continue</h2>
                </div>
            </div>

            {/* Right Form Section */}
            <div className='w-full lg:w-[55%] xl:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 xl:px-32 relative text-white'>
                <Link
                    href="/"
                    className='absolute top-8 left-8 md:left-16 lg:left-24 xl:left-32 flex items-center gap-2 text-gray-400 hover:text-white transition-colors'
                >
                    <ArrowLeft className='w-5 h-5' />
                    <span>Back</span>
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md mx-auto mt-12"
                >
                    <h1 className='text-4xl font-bold mb-2'>Log in</h1>
                    <p className='text-gray-400 mb-8'>Don't have an account? <Link href="/register" className='text-[#22c55e] hover:text-[#16a34a] underline underline-offset-4 transition-colors'>Sign up</Link></p>

                    <form onSubmit={handleLogin} className='flex flex-col gap-5'>
                        <div>
                            <input
                                type="email"
                                placeholder='Email'
                                className='w-full bg-[#1e1b29] border border-[#3b354b] rounded-xl py-3.5 px-4 text-white focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e] focus:outline-none transition-colors'
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                            />
                        </div>

                        <div className='relative'>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder='Enter your password'
                                className='w-full bg-[#1e1b29] border border-[#3b354b] rounded-xl py-3.5 px-4 pr-12 text-white focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e] focus:outline-none transition-colors'
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                            />
                            <button type="button" className='absolute right-4 top-3.5 text-gray-400 hover:text-gray-300' onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <EyeOff className='w-5 h-5' /> : <EyeIcon className='w-5 h-5' />}
                            </button>
                        </div>

                        {errorMsg && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">
                                {errorMsg}
                            </div>
                        )}

                        <button
                            disabled={!formValidation || loading}
                            className={`w-full font-semibold py-3.5 rounded-xl transition-all duration-200 mt-2 ${formValidation
                                ? "bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-[0_4px_14px_0_rgba(34,197,94,0.39)]"
                                : "bg-[#2f2a3f] text-gray-500 cursor-not-allowed"
                                }`}
                        >
                            {loading ? <span className='flex items-center justify-center gap-2'><Loader2 className='w-5 h-5 animate-spin' /> Logging in...</span> : "Log in"}
                        </button>

                        <div className='flex items-center gap-4 text-gray-500 text-sm my-2'>
                            <span className='flex-1 h-px bg-[#3b354b]'></span>
                            Or log in with
                            <span className='flex-1 h-px bg-[#3b354b]'></span>
                        </div>

                        <button type="button" className='w-full flex items-center justify-center gap-3 bg-transparent border border-[#3b354b] hover:bg-[#252134] py-3.5 rounded-xl text-white font-medium transition-all duration-200' onClick={() => signIn("google", { callbackUrl: "/" })}>
                            <Image src={googleImage} width={20} height={20} alt='google' />
                            Google
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    )
}
'use client'
import { EyeIcon, EyeOff, Loader2 } from 'lucide-react'
import React, { FormEvent, useState } from 'react'
import { motion } from "motion/react"
import Image from 'next/image'
import googleImage from "@/assets/google.png"
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import Link from 'next/link'

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await signIn("credentials", { email, password })
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }

    const formValidation = email !== "" && password !== ""

    return (
        <div className='flex min-h-screen bg-[#16141e] font-sans'>
            {/* Left Image Section */}
            <div className='hidden lg:flex lg:w-[45%] xl:w-1/2 relative'>
                <Image
                    src="https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?q=80&w=2070&auto=format&fit=crop"
                    fill
                    className="object-cover"
                    alt="Food delivery driver"
                    sizes="(max-width: 1024px) 0vw, (max-width: 1280px) 45vw, 50vw"
                    priority
                />
                <div className='absolute inset-0 bg-black/30'></div>
                <div className="absolute inset-0 flex flex-col justify-end p-16 bg-gradient-to-t from-black/80 to-transparent">
                    <h2 className="text-4xl xl:text-5xl font-semibold text-white mb-3">Delicious Meals,</h2>
                    <h2 className="text-4xl xl:text-5xl font-semibold text-white">Delivered Fast</h2>
                </div>
            </div>

            {/* Right Form Section */}
            <div className='w-full lg:w-[55%] xl:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 xl:px-32 relative text-white'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md mx-auto"
                >
                    <h1 className='text-4xl font-bold mb-2'>Log in</h1>
                    <p className='text-gray-400 mb-8'>Don't have an account? <Link href="/register" className='text-[#22c55e] hover:text-[#16a34a] underline underline-offset-4 transition-colors'>Sign up</Link></p>

                    <form onSubmit={handleLogin} className='flex flex-col gap-5'>

                        <div>
                            <input
                                type="text"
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

                        <div className='flex items-center gap-2 mt-1 mb-2'>
                            <label className='flex items-center gap-2 cursor-pointer'>
                                <input type='checkbox' className='w-4 h-4 rounded bg-[#1e1b29] border-[#3b354b] accent-[#22c55e] cursor-pointer' />
                                <span className='text-sm text-gray-300'>Remember me</span>
                            </label>
                            <a href="#" className="text-sm text-[#22c55e] hover:text-[#16a34a] ml-auto underline underline-offset-4 transition-colors">Forgot password?</a>
                        </div>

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
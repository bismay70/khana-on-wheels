import { EyeIcon, EyeOff, Loader2, ArrowLeft } from 'lucide-react'
import React, { useState } from 'react'
import { motion } from "motion/react"
import Image from 'next/image'
import googleImage from "@/assets/google.png"
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import Link from 'next/link'

type propType = {
    previousStep: (s: number) => void
}

export default function RegisterForm({ previousStep }: propType) {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [agreeTerms, setAgreeTerms] = useState(false)
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)
    const router = useRouter()

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setErrorMsg(null)
        try {
            await axios.post("/api/auth/register", {
                name, email, password
            })
            router.push("/login")
            setLoading(false)
        } catch (error: any) {
            console.log(error)
            const msg = error.response?.data?.message || "Registration failed. Please try again."
            setErrorMsg(msg)
            setLoading(false)
        }
    }

    const formValidation = name !== "" && email !== "" && password !== "" && agreeTerms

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
                    <h2 className="text-4xl xl:text-5xl font-semibold text-white mb-3">Fresh Groceries,</h2>
                    <h2 className="text-4xl xl:text-5xl font-semibold text-white">Delivered Fast</h2>
                </div>
            </div>

            {/* Right Form Section */}
            <div className='w-full lg:w-[55%] xl:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 xl:px-32 relative text-white'>

                <button
                    onClick={() => previousStep(1)}
                    className='absolute top-8 left-8 md:left-16 lg:left-24 xl:left-32 flex items-center gap-2 text-gray-400 hover:text-white transition-colors'
                >
                    <ArrowLeft className='w-5 h-5' />
                    <span>Back</span>
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md mx-auto mt-12"
                >
                    <h1 className='text-4xl font-bold mb-2'>Create an account</h1>
                    <p className='text-gray-400 mb-8'>Already have an account? <Link href="/login" className='text-[#22c55e] hover:text-[#16a34a] underline underline-offset-4 transition-colors'>Log in</Link></p>

                    <form onSubmit={handleRegister} className='flex flex-col gap-5'>

                        <div>
                            <input
                                type="text"
                                placeholder='Name'
                                className='w-full bg-[#1e1b29] border border-[#3b354b] rounded-xl py-3.5 px-4 text-white focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e] focus:outline-none transition-colors'
                                onChange={(e) => setName(e.target.value)}
                                value={name}
                            />
                        </div>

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

                        <div className='flex items-center gap-2 mt-1 mb-2'>
                            <label className='flex items-center gap-3 cursor-pointer'>
                                <input
                                    type='checkbox'
                                    className='w-5 h-5 rounded bg-[#1e1b29] border-[#3b354b] accent-[#22c55e] cursor-pointer'
                                    onChange={(e) => setAgreeTerms(e.target.checked)}
                                    checked={agreeTerms}
                                />
                                <span className='text-sm text-gray-300'>I agree to the <a href="#" className="underline underline-offset-4 hover:text-white transition-colors">Terms & Conditions</a></span>
                            </label>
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
                            {loading ? <span className='flex items-center justify-center gap-2'><Loader2 className='w-5 h-5 animate-spin' /> Creating account...</span> : "Create account"}
                        </button>

                        <div className='flex items-center gap-4 text-gray-500 text-sm my-2'>
                            <span className='flex-1 h-px bg-[#3b354b]'></span>
                            Or register with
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
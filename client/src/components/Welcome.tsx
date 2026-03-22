'use client'
import React from 'react'
import { motion } from "motion/react"
import { ArrowRight, Bike, ShoppingBasket } from 'lucide-react'
import Image from 'next/image'

type propType = {
    nextStep: (s: number) => void
}

function Welcome({ nextStep }: propType) {
    return (
        <div className='flex items-center justify-center min-h-screen bg-[#7ba977] overflow-hidden relative p-4'>

            {/* Abstract background lines (simulated with SVG) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none flex justify-center items-center">
                <svg viewBox="0 0 1000 1000" className="w-full h-full max-w-none">
                    <path d="M 0 300 Q 250 300 250 100 L 250 -100" fill="transparent" stroke="white" strokeWidth="2" />
                    <path d="M 750 1100 L 750 700 Q 750 500 1000 500" fill="transparent" stroke="white" strokeWidth="2" />
                </svg>
            </div>

            {/* Left Floating Card - Preserved content structure but hidden on mobile */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="hidden lg:flex absolute left-8 xl:left-24 top-1/4 bg-white rounded-3xl p-6 shadow-2xl flex-col max-w-[280px]"
            >
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center -mt-16 mb-4 shadow-lg mx-auto border-4 border-white">
                    <ShoppingBasket className='w-12 h-12 text-green-600' />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-1">KhanaOnWheels</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-3">Your one-stop destination for fresh groceries, organic produce, and daily essentials delivered right to your doorstep.</p>
                <div className="flex justify-between items-center mt-auto">
                    <span className="font-bold text-gray-800">Fresh</span>
                </div>
            </motion.div>

            {/* Right Floating Card - Visual element hidden on mobile */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden lg:block absolute right-8 xl:right-24 top-1/3"
            >
                <div className="relative">
                    <div className="w-64 h-64 rounded-full bg-white/20 absolute -z-10 top-4 left-4 blur-xl"></div>
                    <div className="w-56 h-56 rounded-full bg-gradient-to-tr from-green-200 to-white shadow-2xl flex items-center justify-center border-8 border-[#6b9d67]">
                        <Bike className='w-24 h-24 text-orange-500 drop-shadow-md' />
                    </div>
                </div>
            </motion.div>

            {/* Center Main Screen (Phone-like UI) */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='w-full max-w-sm bg-[#1e1e24] h-[80vh] min-h-[600px] max-h-[800px] rounded-[40px] shadow-2xl flex flex-col relative border-8 border-gray-900 border-x-4'
            >
                {/* Phone Status Bar */}
                <div className="flex justify-between items-center px-6 pt-4 text-xs text-transparent font-medium">
                    <span>9:41</span>
                    <div className="flex gap-1.5 items-center">
                        <div className="w-4 h-3 rounded-sm border border-transparent"></div>
                        <div className="w-3 h-3 rounded-full border border-transparent"></div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center z-10 relative">

                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-10">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2">
                            <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="rgba(255,255,255,0.1)" />
                        </svg>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className='mb-8'
                    >
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                            <ShoppingBasket className='w-10 h-10 text-green-400' />
                        </div>
                        <h1 className='text-3xl font-bold text-white mb-2 leading-tight'>KhanaOnWheels</h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className='text-gray-400 text-base mb-12'
                    >
                        Your one-stop destination for fresh groceries, organic produce, and daily essentials delivered right to your doorstep.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="relative w-full h-48 mb-8 flex items-center justify-center"
                    >
                        {/* Abstract Delivery Illustration replacing Bike */}
                        <div className="absolute -bottom-4 w-48 h-12 bg-black/40 rounded-[100%] blur-md"></div>
                        <Bike className='w-28 h-28 text-orange-400 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] z-10' />
                        <div className="absolute right-10 top-0 text-white/20 text-6xl">✨</div>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className='relative z-50 w-16 h-16 flex-shrink-0 flex items-center justify-center bg-white hover:bg-gray-100 text-[#1e1e24] rounded-full shadow-[0_10px_20px_-5px_rgba(255,255,255,0.3)] transition-all duration-300 active:scale-95 mx-auto'
                        onClick={() => nextStep(2)}
                    >
                        <ArrowRight className="w-8 h-8" />
                    </motion.button>
                </div>

                {/* Background design accents in the phone - ensure they are trapped inside a pseudo-wrapper so they don't break outside without overflow-hidden on the main card */}
                <div className="absolute inset-0 overflow-hidden rounded-[32px] pointer-events-none z-0">
                    <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
                    <div className="absolute top-0 -right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>
                </div>
            </motion.div>
        </div>
    )
}

export default Welcome



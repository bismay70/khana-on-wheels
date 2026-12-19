'use client'
import React from 'react'
import { motion } from 'motion/react'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/redux/store'
import { addToCart, decreaseQuantity, increaseQuantity } from '@/redux/cartSlice'
import Image from 'next/image'

interface StaticItem {
  _id: string
  name: string
  category: string
  price: string
  unit: string
  image: string
}

function ProductImage({ src, alt }: { src: string; alt: string }) {
  const isLocal = src.startsWith('/')
  if (isLocal) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 50vw, 20vw"
        className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
      />
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
    />
  )
}

export default function StaticProductCard({ item }: { item: StaticItem }) {
  const dispatch = useDispatch<AppDispatch>()
  const { cartData } = useSelector((state: RootState) => state.cart)
  const cartItem = cartData.find((i) => i._id.toString() === item._id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: false, amount: 0.2 }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col group"
    >
      {/* Image */}
      <div className="relative w-full aspect-square bg-gray-50 overflow-hidden">
        <ProductImage src={item.image} alt={item.name} />
        {/* Category badge */}
        <span className="absolute top-2 left-2 text-[10px] font-semibold bg-white/90 backdrop-blur-sm text-green-700 px-2 py-0.5 rounded-full border border-green-100 shadow-sm line-clamp-1 max-w-[90%]">
          {item.category}
        </span>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1 gap-1">
        <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">{item.name}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{item.unit}</span>
          <span className="text-green-700 font-bold text-base">₹{item.price}</span>
        </div>

        {/* Cart controls */}
        {!cartItem ? (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch(addToCart({ ...item, quantity: 1 }))}
            className="mt-3 flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white rounded-full py-2 text-xs font-semibold transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 flex items-center justify-between bg-green-50 border border-green-200 rounded-full py-1.5 px-3"
          >
            <button
              onClick={() => dispatch(decreaseQuantity(item._id))}
              className="w-6 h-6 flex items-center justify-center rounded-full bg-green-100 hover:bg-green-200 transition"
            >
              <Minus className="w-3 h-3 text-green-700" />
            </button>
            <span className="text-sm font-bold text-gray-800">{cartItem.quantity}</span>
            <button
              onClick={() => dispatch(increaseQuantity(item._id))}
              className="w-6 h-6 flex items-center justify-center rounded-full bg-green-100 hover:bg-green-200 transition"
            >
              <Plus className="w-3 h-3 text-green-700" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

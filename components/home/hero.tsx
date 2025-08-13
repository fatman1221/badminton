'use client'

import Link from 'next/link'
import { ArrowRight, Play, Star } from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="bg-white">
      <div className="container-responsive py-16 lg:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-4xl lg:text-5xl font-bold text-gray-900"
          >
            羽毛球装备，一站购齐
          </motion.h1>
          <p className="mt-4 text-lg text-gray-600">
            精选 YONEX 等专业品牌，专注高品质与专业体验
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/products" className="btn-primary px-6 py-3">
              立即选购
            </Link>
            <Link href="/brands" className="btn-outline px-6 py-3">
              浏览品牌
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
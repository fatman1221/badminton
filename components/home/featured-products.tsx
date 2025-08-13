'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

// Mock data - 实际项目中应该从API获取
const featuredProducts = [
  {
    id: '1',
    name: 'YONEX 弓箭11羽毛球拍',
    price: 1299,
    salePrice: 1099,
    image: '/images/racket-1.jpg',
    rating: 4.8,
    reviewCount: 156,
    brand: 'YONEX',
    isNew: true,
    isHot: false,
  },
  {
    id: '2',
    name: 'Victor 胜利羽毛球拍',
    price: 899,
    salePrice: null,
    image: '/images/racket-2.jpg',
    rating: 4.6,
    reviewCount: 89,
    brand: 'Victor',
    isNew: false,
    isHot: true,
  },
  {
    id: '3',
    name: 'Li-Ning 李宁羽毛球',
    price: 89,
    salePrice: 69,
    image: '/images/shuttle-1.jpg',
    rating: 4.7,
    reviewCount: 234,
    brand: 'Li-Ning',
    isNew: false,
    isHot: true,
  },
  {
    id: '4',
    name: 'Adidas 运动鞋',
    price: 599,
    salePrice: null,
    image: '/images/shoe-1.jpg',
    rating: 4.5,
    reviewCount: 67,
    brand: 'Adidas',
    isNew: true,
    isHot: false,
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container-responsive">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.slice(0, 3).map((product) => (
            <div key={product.id} className="bg-white rounded-xl border p-4">
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-4xl">🏸</span>
              </div>
              <div className="mt-4">
                <div className="text-sm text-primary font-medium">{product.brand}</div>
                <h3 className="mt-1 font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
                <div className="mt-2 text-lg font-bold text-gray-900">
                  {formatPrice(product.salePrice ?? product.price)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/products" className="btn-outline px-6 py-3">查看更多</Link>
        </div>
      </div>
    </section>
  )
}
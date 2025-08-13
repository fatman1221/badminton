import { Hero } from '@/components/home/hero'
import { FeaturedProducts } from '@/components/home/featured-products'
// 简化首页，只保留 Hero 和精选产品

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedProducts />
    </div>
  )
} 
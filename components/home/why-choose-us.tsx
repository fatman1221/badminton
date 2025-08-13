'use client'

import { motion } from 'framer-motion'
import { Shield, Truck, Headphones, Award, Clock, Users } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: '正品保证',
    description: '所有商品均为正品，假一赔十，品质有保障',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Truck,
    title: '快速配送',
    description: '全国包邮，24小时内发货，3-5天送达',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Headphones,
    title: '专业客服',
    description: '7×24小时在线客服，专业解答您的疑问',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Award,
    title: '品质保证',
    description: '严选优质商品，专业团队把关，品质无忧',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    icon: Clock,
    title: '售后无忧',
    description: '7天无理由退换，30天质量问题包换',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    icon: Users,
    title: '专业团队',
    description: '羽毛球专业团队，为您推荐最适合的装备',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container-responsive">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            为什么选择我们
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            我们致力于为羽毛球爱好者提供最优质的产品和服务体验
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="text-center p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
                {/* Icon */}
                <div className={`w-20 h-20 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-10 h-10 ${feature.color}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 lg:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">10+</div>
              <div className="text-white/90">年行业经验</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">50+</div>
              <div className="text-white/90">合作品牌</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">10000+</div>
              <div className="text-white/90">满意客户</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">99%</div>
              <div className="text-white/90">客户满意度</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 
'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: '张先生',
    role: '羽毛球教练',
    content: '作为专业的羽毛球教练，我对装备的要求很高。这个平台的产品质量非常好，特别是YONEX的球拍，手感很棒，推荐给所有学员。',
    rating: 5,
    avatar: '/avatars/user-1.jpg',
  },
  {
    id: 2,
    name: '李女士',
    role: '业余爱好者',
    content: '刚开始学习羽毛球，客服很耐心地帮我选择了适合的装备。球拍质量很好，价格也合理，服务很贴心。',
    rating: 5,
    avatar: '/avatars/user-2.jpg',
  },
  {
    id: 3,
    name: '王先生',
    role: '大学生',
    content: '在学校打羽毛球，需要性价比高的装备。这里的选择很多，价格实惠，质量也不错，很适合学生党。',
    rating: 4,
    avatar: '/avatars/user-3.jpg',
  },
  {
    id: 4,
    name: '陈女士',
    role: '公司职员',
    content: '经常和同事一起打羽毛球，在这里买过好几次了。配送很快，包装很好，产品都是正品，很放心。',
    rating: 5,
    avatar: '/avatars/user-4.jpg',
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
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
            Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear what our customers say
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 h-full">
                {/* Quote Icon */}
                <div className="text-primary/20 mb-4">
                  <Quote className="w-8 h-8" />
                </div>

                {/* Content */}
                <p className="text-gray-600 mb-6 leading-relaxed line-clamp-4">
                  "{testimonial.content}"
                </p>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              加入我们的客户大家庭
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              成为我们的一员，享受专业的羽毛球装备和服务，让您的羽毛球运动更加精彩
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg px-8 py-4">
                立即注册
              </button>
              <button className="btn-outline text-lg px-8 py-4">
                了解更多
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true)
      setIsLoading(false)
      setEmail('')
    }, 1000)
  }

  if (isSubscribed) {
    return (
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="container-responsive text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-white"
          >
            <CheckCircle className="w-16 h-16 mx-auto mb-6 text-white/80" />
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              订阅成功！
            </h3>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              感谢您的订阅！我们将定期为您发送最新的产品信息、优惠活动和羽毛球技巧分享。
            </p>
            <button
              onClick={() => setIsSubscribed(false)}
              className="btn-outline bg-white text-primary hover:bg-gray-50"
            >
              订阅其他邮箱
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-white"
        >
          <Mail className="w-16 h-16 mx-auto mb-6 text-white/80" />
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            订阅我们的通讯
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            获取最新的产品信息、独家优惠和专业的羽毛球技巧分享
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="输入您的邮箱地址"
                  className="w-full px-4 py-3 rounded-lg border-0 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !email}
                className="btn bg-white text-primary hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold inline-flex items-center"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin mr-2" />
                ) : (
                  <Send className="w-5 h-5 mr-2" />
                )}
                {isLoading ? '订阅中...' : '订阅'}
              </button>
            </div>
          </form>

          <p className="text-sm text-white/70 mt-4">
            我们承诺不会向第三方分享您的邮箱信息
          </p>
        </motion.div>
      </div>
    </section>
  )
} 
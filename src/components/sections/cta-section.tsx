'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export function CTASection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Готовы начать проект?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Свяжитесь с нами сегодня и получите бесплатную консультацию 
            по вашему проекту
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300">
              Обсудить проект
            </button>
            <button className="px-8 py-4 border border-gray-600 text-gray-300 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300">
              Посмотреть портфолио
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Palette, TrendingUp, Video, Megaphone, BarChart3, Layers } from 'lucide-react'

const services = [
  {
    icon: Palette,
    number: '01',
    title: 'Brand Identity',
    description: 'From logo to full visual systems, we create distinctive brands that resonate with your audience and stand out in the market.',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Layers,
    number: '02',
    title: 'Creative Direction',
    description: 'Strategic creative leadership that aligns every touchpoint with your brand vision and business objectives.',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Video,
    number: '03',
    title: 'Motion & Video',
    description: 'Engaging video content and motion graphics that capture attention and tell your story in dynamic ways.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Megaphone,
    number: '04',
    title: 'Advertising',
    description: 'Data-driven campaigns across all channels that drive awareness, engagement, and conversions.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: TrendingUp,
    number: '05',
    title: 'Digital Marketing',
    description: 'Comprehensive digital strategies including SEO, social media, and content marketing that deliver ROI.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: BarChart3,
    number: '06',
    title: 'Brand Strategy',
    description: 'In-depth research and strategic planning to position your brand for long-term success and growth.',
    color: 'from-indigo-500 to-purple-500'
  }
]

export function FeaturesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="services" className="py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-50 to-transparent opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-orange-600 font-bold text-sm uppercase tracking-wider mb-4">
            What We Do
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-black">
            Our Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Full-service creative solutions that transform brands and drive business growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white border-2 border-black p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Service number */}
              <div className="absolute top-6 right-6">
                <span className="text-6xl font-black text-gray-100 group-hover:text-orange-100 transition-colors">
                  {service.number}
                </span>
              </div>

              {/* Icon */}
              <div className={`inline-flex p-4 mb-6 bg-gradient-to-br ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>

              <h3 className="text-2xl font-black mb-4 text-black">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Arrow on hover */}
              <div className="flex items-center text-black font-bold group-hover:text-orange-600 transition-colors">
                <span className="mr-2">Learn More</span>
                <svg 
                  className="w-5 h-5 group-hover:translate-x-2 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>

              {/* Hover border effect */}
              <div className={`absolute inset-0 border-4 border-transparent group-hover:border-gradient opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="bg-black text-white p-12 md:p-16">
            <h3 className="text-3xl md:text-5xl font-black mb-6">
              Ready to Create Something
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-600">
                Extraordinary?
              </span>
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and turn your vision into reality
            </p>
            <a
              href="#contact"
              className="inline-block px-10 py-5 bg-gradient-to-r from-orange-600 to-pink-600 text-white text-lg font-bold hover:scale-105 transition-transform duration-300"
            >
              Start Your Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
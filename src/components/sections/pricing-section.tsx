'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight } from 'lucide-react'

const projects = [
  {
    title: 'NEXUS Fashion',
    category: 'Branding & E-commerce',
    image: '🎨',
    description: 'Complete brand redesign and Shopify store for luxury fashion retailer',
    metrics: ['+340% Sales', '+125% Traffic', '2.5x Conversion'],
    gradient: 'from-pink-500 to-orange-500'
  },
  {
    title: 'TechFlow SaaS',
    category: 'Product Design & Marketing',
    image: '💻',
    description: 'Full product design system and launch campaign for B2B software',
    metrics: ['50K Users', '$2M ARR', 'Featured in TechCrunch'],
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'GreenLife Organic',
    category: 'Brand Identity & Packaging',
    image: '🌿',
    description: 'Sustainable brand identity and packaging for organic food company',
    metrics: ['Award Winner', '+200% Recognition', 'Retail Nationwide'],
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    title: 'BeatDrop Music',
    category: 'App Design & Motion',
    image: '🎵',
    description: 'Mobile app UX/UI and promotional campaign for music streaming platform',
    metrics: ['1M Downloads', '4.8★ Rating', 'App of the Day'],
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Velocity Sports',
    category: 'Campaign & Social',
    image: '⚡',
    description: 'Multi-channel advertising campaign and social media strategy',
    metrics: ['100M Impressions', '+450% Engagement', 'Viral Success'],
    gradient: 'from-orange-500 to-red-500'
  },
  {
    title: 'FinanceHub',
    category: 'Web Design & Development',
    image: '💰',
    description: 'Enterprise website and brand positioning for fintech startup',
    metrics: ['$10M Series A', 'SOC 2 Certified', 'Industry Leader'],
    gradient: 'from-indigo-500 to-blue-500'
  }
]

export function PricingSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="work" className="py-32 bg-black relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-orange-500 font-bold text-sm uppercase tracking-wider mb-4">
            Case Studies
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white">
            Featured Work
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real results for real clients. See how we've helped brands grow and succeed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-zinc-900 border-2 border-zinc-800 hover:border-white transition-all duration-300 overflow-hidden"
            >
              {/* Project image placeholder */}
              <div className={`h-64 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-8xl grayscale group-hover:grayscale-0 transition-all duration-300`}>
                {project.image}
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs uppercase tracking-wider text-gray-500 font-bold">
                  {project.category}
                </span>
                <h3 className="text-2xl font-black text-white mt-2 mb-3 group-hover:text-orange-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.metrics.map((metric, i) => (
                    <span key={i} className="px-3 py-1 bg-zinc-800 text-white text-xs font-bold">
                      {metric}
                    </span>
                  ))}
                </div>

                {/* View case study button */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-white font-bold group-hover:text-orange-400 transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>

              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`} />
            </motion.div>
          ))}
        </div>

        {/* View all work CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className="inline-block px-10 py-5 bg-white text-black text-lg font-black hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            VIEW ALL PROJECTS
          </a>
        </motion.div>
      </div>
    </section>
  )
}

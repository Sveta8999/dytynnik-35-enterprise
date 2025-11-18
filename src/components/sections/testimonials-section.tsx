'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Zap, Target } from 'lucide-react'

const stats = [
  {
    icon: Award,
    value: '47',
    label: 'Awards Won',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Users,
    value: '200+',
    label: 'Clients Served',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    value: '500+',
    label: 'Projects Delivered',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Target,
    value: '98%',
    label: 'Client Satisfaction',
    gradient: 'from-green-500 to-emerald-500'
  }
]

const team = [
  {
    name: 'Alex Rivera',
    role: 'Creative Director',
    emoji: '🎨',
    specialty: 'Brand Strategy & Visual Identity',
    bio: '15+ years crafting iconic brands'
  },
  {
    name: 'Sarah Chen',
    role: 'Lead Designer',
    emoji: '✨',
    specialty: 'UI/UX & Motion Design',
    bio: 'Award-winning product designer'
  },
  {
    name: 'Marcus Johnson',
    role: 'Art Director',
    emoji: '�',
    specialty: 'Advertising & Campaigns',
    bio: 'Former Nike & Apple creative lead'
  },
  {
    name: 'Elena Volkov',
    role: 'Brand Strategist',
    emoji: '�',
    specialty: 'Market Research & Positioning',
    bio: 'MBA from Stanford, ex-McKinsey'
  },
  {
    name: 'James Park',
    role: 'Motion Designer',
    emoji: '🎬',
    specialty: 'Video & 3D Animation',
    bio: 'Emmy-nominated motion artist'
  },
  {
    name: 'Sofia Martinez',
    role: 'Copywriter',
    emoji: '✍️',
    specialty: 'Brand Voice & Storytelling',
    bio: 'Published author & content strategist'
  }
]

export function TestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="about" className="py-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`inline-flex p-4 bg-gradient-to-br ${stat.gradient} mb-4`}>
                <stat.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <div className="text-5xl md:text-6xl font-black text-black mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* About section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-orange-600 font-bold text-sm uppercase tracking-wider mb-4">
            About Us
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-8 text-black">
            Meet The Team
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We're a collective of <span className="font-black text-black">award-winning creatives</span>, 
            <span className="font-black text-black"> strategic thinkers</span>, and 
            <span className="font-black text-black"> passionate storytellers</span> who believe 
            that great design can change the world.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="group bg-white border-2 border-black p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Avatar */}
              <div className="w-20 h-20 mb-6 flex items-center justify-center text-6xl bg-gradient-to-br from-orange-100 to-pink-100 border-2 border-black group-hover:scale-110 transition-transform">
                {member.emoji}
              </div>

              <h3 className="text-2xl font-black text-black mb-1">
                {member.name}
              </h3>
              <p className="text-orange-600 font-bold text-sm uppercase tracking-wide mb-3">
                {member.role}
              </p>
              <p className="text-gray-600 font-medium mb-3">
                {member.specialty}
              </p>
              <p className="text-gray-500 text-sm">
                {member.bio}
              </p>

              {/* Social links placeholder */}
              <div className="mt-6 flex gap-3">
                {['LinkedIn', 'Twitter', 'Instagram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-xs text-gray-400 hover:text-orange-600 transition-colors font-bold uppercase"
                  >
                    {social.slice(0, 2)}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-20 text-center bg-black text-white p-12 md:p-16"
        >
          <h3 className="text-3xl md:text-5xl font-black mb-6">
            Want to Join Our Team?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            We're always looking for talented creatives who share our passion for exceptional work.
          </p>
          <a
            href="#careers"
            className="inline-block px-10 py-5 bg-white text-black text-lg font-black hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            VIEW OPEN POSITIONS
          </a>
        </motion.div>
      </div>
    </section>
  )
}

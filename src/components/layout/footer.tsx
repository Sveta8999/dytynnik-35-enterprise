'use client'

import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Dribbble } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Services',
      links: [
        { label: 'Brand Identity', href: '#services' },
        { label: 'Creative Direction', href: '#services' },
        { label: 'Motion & Video', href: '#services' },
        { label: 'Advertising', href: '#services' },
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Our Work', href: '#work' },
        { label: 'Careers', href: '#careers' },
        { label: 'Blog', href: '#blog' },
      ]
    },
    {
      title: 'Contact',
      links: [
        { label: 'hello@pixelforge.studio', href: 'mailto:hello@pixelforge.studio', icon: Mail },
        { label: '+1 (555) 123-4567', href: 'tel:+15551234567', icon: Phone },
        { label: 'New York, NY', href: '#', icon: MapPin },
      ]
    }
  ]

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Dribbble, href: '#', label: 'Dribbble' },
  ]

  return (
    <footer className="bg-black text-white border-t-4 border-orange-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div>
            <a href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-pink-600 flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
                <span className="text-white text-3xl font-black">P</span>
              </div>
              <span className="text-2xl font-black tracking-tighter">
                PixelForge
              </span>
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Award-winning creative agency crafting bold brands and unforgettable experiences.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border-2 border-white/20 hover:border-orange-600 hover:bg-orange-600 flex items-center justify-center transition-all duration-300 group"
                >
                  <social.icon className="w-5 h-5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-black text-sm uppercase tracking-wider mb-6">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-orange-500 transition-colors duration-200 flex items-center gap-2 group"
                    >
                      {'icon' in link && link.icon && <link.icon className="w-4 h-4" />}
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-black mb-4">
              Stay Inspired
            </h3>
            <p className="text-gray-400 mb-6">
              Get creative insights, case studies, and industry trends delivered to your inbox.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="your.email@company.com"
                className="flex-1 px-6 py-4 bg-white/5 border-2 border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-orange-600 transition-colors font-medium"
              />
              <button className="px-8 py-4 bg-gradient-to-r from-orange-600 to-pink-600 text-white font-black uppercase hover:scale-105 transition-transform duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-sm">
              © {currentYear} PixelForge Studio. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm">
              <a href="#privacy" className="text-gray-400 hover:text-white transition-colors font-bold uppercase tracking-wide">
                Privacy
              </a>
              <a href="#terms" className="text-gray-400 hover:text-white transition-colors font-bold uppercase tracking-wide">
                Terms
              </a>
              <a href="#cookies" className="text-gray-400 hover:text-white transition-colors font-bold uppercase tracking-wide">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent stripe */}
      <div className="h-2 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600" />
    </footer>
  )
}
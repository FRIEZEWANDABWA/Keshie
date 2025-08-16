'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Play } from 'lucide-react'
import Link from 'next/link'

export function Hero() {
  const stats = [
    { number: '6+', label: 'Years in Communications' },
    { number: '50+', label: 'Successful Campaigns' },
    { number: '100+', label: 'Media Relations' },
  ]

  return (
    <section id="home" className="min-h-screen relative gradient-bg particle-bg flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="/images/pexels-eva-bronzini-7661068.jpg" 
          alt="Professional workspace" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/90"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-5xl lg:text-7xl font-heading font-bold leading-tight"
            >
              <span className="text-emerald-green">Keshie</span>{' '}
              <span className="text-soft-white">Muchai</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4"
            >
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-heading text-cool-grey">
                Communications & Marketing Professional
              </h2>
              <h3 className="text-base sm:text-xl text-emerald-green font-medium">
                Storyteller • Brand Strategist • Creative Visionary
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-sm sm:text-lg text-cool-grey leading-relaxed max-w-2xl"
            >
              Transforming brands through strategic communications, compelling storytelling, 
              and creative excellence. With 6+ years of experience in corporate communications, 
              I bring a unique blend of strategic thinking and creative vision to every project.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/portfolio">
                <button className="btn-primary flex items-center gap-2">
                  View My Work
                  <ArrowDown size={20} />
                </button>
              </Link>
              <Link href="/about">
                <button className="btn-secondary flex items-center gap-2">
                  <Play size={20} />
                  Learn More
                </button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-cool-grey/20"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-emerald-green">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-cool-grey mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden">
              <img 
                src="/images/pexels-eva-bronzini-7661590.jpg" 
                alt="Professional workspace" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal/60 to-emerald-green/20 rounded-2xl"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="w-32 h-32 mx-auto bg-emerald-green/30 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-emerald-green/50">
                    <span className="text-3xl font-heading font-bold text-emerald-green">KM</span>
                  </div>
                  <p className="text-soft-white font-medium">Strategic Communications Leader</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-emerald-green rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-emerald-green rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
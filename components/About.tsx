'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Camera, Users, Target, Award } from 'lucide-react'

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const timeline = [
    {
      year: '2018',
      title: 'Communications Specialist',
      company: 'Corporate Sector',
      description: 'Started journey in corporate communications and brand strategy'
    },
    {
      year: '2020',
      title: 'Marketing Communications Lead',
      company: 'Non-Profit Sector',
      description: 'Led comprehensive marketing campaigns and media relations'
    },
    {
      year: '2022',
      title: 'Senior Communications Manager',
      company: 'KOFISI',
      description: 'Spearheaded strategic communications and brand development'
    },
    {
      year: '2024',
      title: 'Communications & Marketing Professional',
      company: 'Independent',
      description: 'Providing strategic communications consulting and creative services'
    }
  ]

  const skills = [
    { icon: Target, title: 'Strategic Communications', description: 'Brand strategy and messaging' },
    { icon: Users, title: 'Media Relations', description: 'Press and stakeholder engagement' },
    { icon: Award, title: 'Content Creation', description: 'Compelling copywriting and campaigns' },
    { icon: Camera, title: 'Visual Storytelling', description: 'Photography and brand imagery' },
  ]

  return (
    <section id="about" className="py-20 bg-charcoal/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-bold text-soft-white mb-6">
            About <span className="text-emerald-green">Keshie</span>
          </h2>
          <p className="text-base sm:text-xl text-cool-grey max-w-3xl mx-auto leading-relaxed">
            A passionate communications professional with a creative edge, combining strategic thinking 
            with visual storytelling to create impactful brand experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-heading font-semibold text-soft-white">
              Strategic Communications Leader
            </h3>
            <p className="text-cool-grey leading-relaxed">
              With over 6 years of experience in corporate communications, brand strategy, and media relations, 
              I specialize in crafting compelling narratives that resonate with audiences and drive business results.
            </p>
            <p className="text-cool-grey leading-relaxed">
              My unique background in professional photography adds a creative dimension to my strategic approach, 
              enabling me to tell stories not just through words, but through powerful visual elements that 
              enhance brand identity and engagement.
            </p>
            <div className="pt-4">
              <button className="btn-primary">Download CV</button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="/images/pexels-canvastudio-3194519.jpg" 
                alt="Professional workspace" 
                className="w-full h-full object-cover opacity-10"
              />
            </div>
            <div className="relative grid grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-charcoal/80 p-6 rounded-xl border border-cool-grey/20 card-hover"
                >
                  <skill.icon className="text-emerald-green mb-4" size={32} />
                  <h4 className="font-heading font-semibold text-soft-white mb-2">
                    {skill.title}
                  </h4>
                  <p className="text-cool-grey text-sm">
                    {skill.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Career Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-8"
        >
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-center text-soft-white mb-12">
            Career <span className="text-emerald-green">Journey</span>
          </h3>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-emerald-green/30 hidden sm:block"></div>
            
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                } mb-8 sm:mb-12`}
              >
                <div className={`w-full sm:w-5/12 ${index % 2 === 0 ? 'sm:pr-8 sm:text-right' : 'sm:pl-8 sm:text-left'} px-4 sm:px-0`}>
                  <div className="bg-charcoal/80 p-6 rounded-xl border border-cool-grey/20 card-hover">
                    <div className="text-emerald-green font-bold text-lg mb-2">{item.year}</div>
                    <h4 className="font-heading font-semibold text-soft-white mb-1">{item.title}</h4>
                    <div className="text-muted-copper font-medium mb-3">{item.company}</div>
                    <p className="text-cool-grey text-sm">{item.description}</p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-green rounded-full border-4 border-charcoal hidden sm:block"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
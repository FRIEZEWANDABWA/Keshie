'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MessageSquare, Target, Users, PenTool, Camera, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const services = [
    {
      icon: Target,
      title: 'Communications Strategy',
      description: 'Comprehensive strategic planning for brand messaging, stakeholder engagement, and communication frameworks.',
      features: ['Brand messaging', 'Stakeholder mapping', 'Communication audits', 'Crisis communication planning']
    },
    {
      icon: TrendingUp,
      title: 'Marketing Campaign Development',
      description: 'End-to-end campaign creation from concept to execution, driving engagement and measurable results.',
      features: ['Campaign strategy', 'Multi-channel execution', 'Performance tracking', 'ROI optimization']
    },
    {
      icon: Users,
      title: 'Media Relations',
      description: 'Building and maintaining relationships with media outlets, managing press coverage and public perception.',
      features: ['Press release writing', 'Media kit development', 'Interview preparation', 'Crisis management']
    },
    {
      icon: PenTool,
      title: 'Content Creation & Copywriting',
      description: 'Compelling content that tells your story, engages audiences, and drives action across all platforms.',
      features: ['Website copy', 'Blog articles', 'Social media content', 'Marketing materials']
    },
    {
      icon: Camera,
      title: 'Photography for Brand Storytelling',
      description: 'Professional photography services that capture your brand essence and enhance visual communication.',
      features: ['Corporate headshots', 'Event photography', 'Product photography', 'Brand imagery']
    },
    {
      icon: MessageSquare,
      title: 'Digital Communications',
      description: 'Modern digital strategies including social media management, online reputation, and digital engagement.',
      features: ['Social media strategy', 'Online reputation management', 'Digital content planning', 'Community engagement']
    }
  ]

  return (
    <section id="services" className="py-20 gradient-bg relative overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="/images/pexels-pixabay-265152.jpg" 
          alt="Professional background" 
          className="w-full h-full object-cover opacity-5"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-bold text-soft-white mb-6">
            My <span className="text-emerald-green">Services</span>
          </h2>
          <p className="text-base sm:text-xl text-cool-grey max-w-3xl mx-auto leading-relaxed">
            Comprehensive communications and marketing solutions tailored to elevate your brand 
            and achieve your business objectives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group bg-charcoal/80 p-8 rounded-xl border border-cool-grey/20 card-hover relative overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-green/5 to-muted-copper/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center w-16 h-16 bg-emerald-green/20 rounded-xl mb-6 group-hover:bg-emerald-green/30 transition-colors duration-300">
                  <service.icon className="text-emerald-green" size={32} />
                </div>
                
                <h3 className="text-xl font-heading font-semibold text-soft-white mb-4 group-hover:text-emerald-green transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-cool-grey mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-cool-grey">
                      <div className="w-2 h-2 bg-emerald-green rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 w-full bg-transparent border border-emerald-green text-emerald-green hover:bg-emerald-green hover:text-white py-3 px-6 rounded-lg font-medium transition-all duration-300"
                  >
                    Get Started
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16 p-8 bg-charcoal/60 rounded-2xl border border-cool-grey/20"
        >
          <h3 className="text-2xl font-heading font-bold text-soft-white mb-4">
            Ready to Transform Your Brand?
          </h3>
          <p className="text-cool-grey mb-6 max-w-2xl mx-auto">
            Let's discuss how strategic communications and creative storytelling can elevate 
            your brand and achieve your business goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="btn-primary">
                Schedule Consultation
              </button>
            </Link>
            <Link href="/portfolio">
              <button className="btn-secondary">
                View Portfolio
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Send, Upload } from 'lucide-react'

export function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
    file: null
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@keshiemuchai.com',
      href: 'mailto:hello@keshiemuchai.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+254 700 000 000',
      href: 'tel:+254700000000'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Nairobi, Kenya',
      href: '#'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/keshiemuchai',
      href: 'https://linkedin.com/in/keshiemuchai'
    }
  ]

  const services = [
    'Communications Strategy',
    'Marketing Campaign Development',
    'Media Relations',
    'Content Creation & Copywriting',
    'Photography for Brand Storytelling',
    'Digital Communications',
    'Other'
  ]

  const faqs = [
    {
      question: 'What is your typical project timeline?',
      answer: 'Project timelines vary based on scope, but most communications strategies take 2-4 weeks, while photography projects can be completed within 1-2 weeks.'
    },
    {
      question: 'Do you work with international clients?',
      answer: 'Yes, I work with clients globally through virtual consultations and can travel for photography projects when needed.'
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'I have experience across corporate, non-profit, and creative sectors, with particular expertise in professional services and social impact organizations.'
    }
  ]

  return (
    <section id="contact" className="py-20 gradient-bg relative overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="/images/pexels-junior-teixeira-1064069-2047905.jpg" 
          alt="Contact background" 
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
            Let's <span className="text-emerald-green">Connect</span>
          </h2>
          <p className="text-base sm:text-xl text-cool-grey max-w-3xl mx-auto leading-relaxed">
            Ready to transform your brand through strategic communications? 
            Let's discuss how we can work together to achieve your goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-charcoal/80 p-8 rounded-xl border border-cool-grey/20"
          >
            <h3 className="text-2xl font-heading font-bold text-soft-white mb-6">
              Send Me a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-cool-grey mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal/60 border border-cool-grey/30 rounded-lg px-4 py-3 text-soft-white focus:border-emerald-green focus:outline-none transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-cool-grey mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal/60 border border-cool-grey/30 rounded-lg px-4 py-3 text-soft-white focus:border-emerald-green focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-cool-grey mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal/60 border border-cool-grey/30 rounded-lg px-4 py-3 text-soft-white focus:border-emerald-green focus:outline-none transition-colors"
                    placeholder="Your company"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-cool-grey mb-2">
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-charcoal/60 border border-cool-grey/30 rounded-lg px-4 py-3 text-soft-white focus:border-emerald-green focus:outline-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-cool-grey mb-2">
                  Project Details *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-charcoal/60 border border-cool-grey/30 rounded-lg px-4 py-3 text-soft-white focus:border-emerald-green focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project, goals, and timeline..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-cool-grey mb-2">
                  Attach Files (Optional)
                </label>
                <div className="border-2 border-dashed border-cool-grey/30 rounded-lg p-6 text-center hover:border-emerald-green/50 transition-colors cursor-pointer">
                  <Upload className="mx-auto text-cool-grey mb-2" size={24} />
                  <p className="text-cool-grey text-sm">
                    Drop files here or click to browse
                  </p>
                  <p className="text-cool-grey/60 text-xs mt-1">
                    PDF, DOC, or image files up to 10MB
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info & FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Information */}
            <div className="bg-charcoal/80 p-8 rounded-xl border border-cool-grey/20">
              <h3 className="text-2xl font-heading font-bold text-soft-white mb-6">
                Get in Touch
              </h3>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.href}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-4 p-4 bg-charcoal/60 rounded-lg hover:bg-emerald-green/10 transition-colors group"
                  >
                    <div className="flex items-center justify-center w-12 h-12 bg-emerald-green/20 rounded-lg group-hover:bg-emerald-green/30 transition-colors">
                      <info.icon className="text-emerald-green" size={20} />
                    </div>
                    <div>
                      <div className="text-cool-grey text-sm">{info.label}</div>
                      <div className="text-soft-white font-medium">{info.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-charcoal/80 p-8 rounded-xl border border-cool-grey/20">
              <h3 className="text-2xl font-heading font-bold text-soft-white mb-6">
                Frequently Asked Questions
              </h3>
              
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-cool-grey/20 pb-4 last:border-b-0">
                    <h4 className="text-soft-white font-medium mb-2">
                      {faq.question}
                    </h4>
                    <p className="text-cool-grey text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-charcoal/80 p-8 rounded-xl border border-cool-grey/20">
              <h3 className="text-xl font-heading font-bold text-soft-white mb-4">
                Based in Nairobi, Kenya
              </h3>
              <div className="h-48 rounded-lg overflow-hidden relative">
                <img 
                  src="/images/pexels-pixabay-270637 (1).jpg" 
                  alt="Nairobi cityscape" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent flex items-end justify-center pb-4">
                  <div className="text-center">
                    <MapPin className="text-emerald-green mx-auto mb-1" size={24} />
                    <p className="text-soft-white text-sm font-medium">Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { ExternalLink, Camera, MessageSquare } from 'lucide-react'
import Link from 'next/link'

export function Portfolio() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'KOFISI Brand Strategy Campaign',
      category: 'communications',
      type: 'Brand Strategy',
      description: 'Comprehensive brand positioning and messaging strategy that increased brand awareness by 150%.',
      image: '/images/project1.jpg',
      tags: ['Brand Strategy', 'Communications', 'Campaign Development'],
      results: ['150% increase in brand awareness', '200% growth in media mentions', '85% stakeholder satisfaction']
    },
    {
      id: 2,
      title: 'Corporate Communications Overhaul',
      category: 'communications',
      type: 'Communications Strategy',
      description: 'Complete restructuring of internal and external communications framework for a Fortune 500 company.',
      image: '/images/project2.jpg',
      tags: ['Internal Communications', 'Strategy', 'Change Management'],
      results: ['40% improvement in employee engagement', '60% reduction in communication gaps', 'Streamlined messaging across all channels']
    },
    {
      id: 3,
      title: 'Non-Profit Awareness Campaign',
      category: 'communications',
      type: 'Campaign Development',
      description: 'Multi-channel awareness campaign that drove significant engagement and donor acquisition.',
      image: '/images/project3.jpg',
      tags: ['Campaign Strategy', 'Media Relations', 'Content Creation'],
      results: ['300% increase in donations', '500% growth in social media engagement', 'National media coverage']
    },
    {
      id: 4,
      title: 'Executive Portrait Series',
      category: 'photography',
      type: 'Corporate Photography',
      description: 'Professional headshots and corporate portraits for C-suite executives and leadership teams.',
      image: '/images/photo1.jpg',
      tags: ['Portrait Photography', 'Corporate Branding', 'Visual Identity'],
      results: ['Enhanced professional image', 'Consistent brand representation', 'Improved LinkedIn engagement']
    },
    {
      id: 5,
      title: 'Brand Storytelling Photography',
      category: 'photography',
      type: 'Brand Photography',
      description: 'Visual storytelling project capturing company culture and values through authentic imagery.',
      image: '/images/photo2.jpg',
      tags: ['Brand Photography', 'Storytelling', 'Culture Documentation'],
      results: ['Authentic brand representation', 'Increased employee pride', 'Enhanced recruitment materials']
    },
    {
      id: 6,
      title: 'Event Documentation',
      category: 'photography',
      type: 'Event Photography',
      description: 'Comprehensive event coverage including keynote speeches, networking, and behind-the-scenes moments.',
      image: '/images/photo3.jpg',
      tags: ['Event Photography', 'Documentation', 'Social Media Content'],
      results: ['Complete event documentation', 'Social media content library', 'Marketing material assets']
    }
  ]

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'communications', label: 'Communications & Marketing' },
    { id: 'photography', label: 'Creative Photography' }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="portfolio" className="py-20 bg-charcoal/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-bold text-soft-white mb-6">
            My <span className="text-emerald-green">Portfolio</span>
          </h2>
          <p className="text-base sm:text-xl text-cool-grey max-w-3xl mx-auto leading-relaxed mb-8">
            A showcase of strategic communications projects and creative photography work 
            that demonstrate measurable impact and visual excellence.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-emerald-green text-white'
                    : 'bg-charcoal/60 text-cool-grey hover:text-emerald-green border border-cool-grey/20'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group bg-charcoal/80 rounded-xl overflow-hidden border border-cool-grey/20 card-hover"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.category === 'photography' 
                    ? `/images/${['pexels-eva-bronzini-7661068.jpg', 'pexels-hillaryfox-1595385.jpg', 'merakist-CNbRsQj8mHQ-unsplash.jpg'][index % 3]}`
                    : `/images/${['diggity-marketing-SB0WARG16HI-unsplash.jpg', 'marvin-meyer-SYTO3xs06fU-unsplash.jpg', 'pexels-mikael-blomkvist-6476808.jpg'][index % 3]}`
                  }
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent"></div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ExternalLink className="text-white" size={24} />
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-emerald-green bg-emerald-green/20 px-3 py-1 rounded-full">
                    {project.type}
                  </span>
                </div>

                <h3 className="text-lg font-heading font-semibold text-soft-white mb-3 group-hover:text-emerald-green transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-cool-grey text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs text-cool-grey bg-charcoal/60 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Results */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-soft-white">Key Results:</h4>
                  <ul className="space-y-1">
                    {project.results.slice(0, 2).map((result, resultIndex) => (
                      <li key={resultIndex} className="flex items-center text-xs text-cool-grey">
                        <div className="w-1.5 h-1.5 bg-emerald-green rounded-full mr-2 flex-shrink-0"></div>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="mt-4 w-full bg-transparent border border-emerald-green/50 text-emerald-green hover:bg-emerald-green hover:text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300">
                  View Case Study
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Portfolio CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-heading font-bold text-soft-white mb-4">
            Want to See More Work?
          </h3>
          <p className="text-cool-grey mb-6 max-w-2xl mx-auto">
            Explore detailed case studies and additional projects in my comprehensive portfolio.
          </p>
          <Link href="/contact">
            <button className="btn-primary">
              Discuss Your Project
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
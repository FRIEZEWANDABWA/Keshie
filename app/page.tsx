'use client'

import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Portfolio } from '@/components/Portfolio'
import { Services } from '@/components/Services'
import { Contact } from '@/components/Contact'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
    </div>
  )
}
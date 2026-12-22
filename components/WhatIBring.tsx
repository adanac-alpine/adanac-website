'use client'

import { Handshake, Wrench, GraduationCap, Languages } from 'lucide-react'
import { motion } from 'framer-motion'
import { FadeIn, StaggerChildren, StaggerItem } from './animation/FadeIn'
import PhoneFold from './PhoneFold'
import TrianglePattern from './brand/TrianglePattern'

export default function WhatIBring() {
  const differentiators = [
    {
      title: 'Multi-Vendor Governance',
      description: "Digital banking projects involve VeriPark, core banking vendors, payment processors, and internal teams. I coordinate across all of them — RAID management, dependency tracking, and escalation — so nothing falls through the cracks.",
      icon: <Handshake className="w-6 h-6" strokeWidth={1.5} />,
    },
    {
      title: 'Hands-On Involvement',
      description: "I don't just advise from the sidelines. I write requirements, help plan the work, advise on configuration, test, and sit in the room with your team during UAT.",
      icon: <Wrench className="w-6 h-6" strokeWidth={1.5} />,
    },
    {
      title: 'Coaching & Team Building',
      description: "I've worked closely with and coached high-performing project teams. I help your team build internal capability, not dependency.",
      icon: <GraduationCap className="w-6 h-6" strokeWidth={1.5} />,
    },
    {
      title: 'Bilingual',
      description: 'English and Russian. Useful when working with diverse teams and international stakeholders.',
      icon: <Languages className="w-6 h-6" strokeWidth={1.5} />,
    },
  ]

  return (
    <section className="relative overflow-hidden py-24 bg-navy text-white">
      <TrianglePattern variant="dark" opacity={0.08} className="absolute inset-0 w-full h-full" />
      <div className="relative z-10 container mx-auto px-6 md:px-12">

        <FadeIn>
          <div className="max-w-3xl mb-16 space-y-4">
            <span className="text-xs font-bold tracking-widest text-glacier-300 uppercase">
              Why Me
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              What I bring to your project
            </h2>
          </div>
        </FadeIn>

<StaggerChildren stagger={0.1}>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
             {differentiators.map((item, idx) => (
               <StaggerItem key={idx}>
                 <div className="border rounded-xl border-white/10 bg-white/5 backdrop-blur-sm p-5 md:p-6">
                   <PhoneFold
                     title={item.title}
                     headingClassName="text-lg font-bold"
                     bodyClassName="mt-4"
                     icon={
                       <motion.div
                         whileHover={{ scale: 1.05 }}
                         transition={{ duration: 0.3 }}
                         className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-glacier-300"
                       >
                         {item.icon}
                       </motion.div>
                     }
                   >
                     <p className="text-white/60 text-sm leading-relaxed">
                       {item.description}
                     </p>
                   </PhoneFold>
                 </div>
               </StaggerItem>
             ))}
           </div>
         </StaggerChildren>

      </div>
    </section>
  )
}

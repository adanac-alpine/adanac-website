'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FadeIn, StaggerChildren, StaggerItem } from './animation/FadeIn'

// Move static services array outside of the component to prevent recreation on every render cycle.
const SERVICES_DATA = [
  {
    title: 'VeriChannel Migration',
    description:
      'Helping credit unions move from legacy platforms to VeriPark VeriChannel — requirements, scope classification, vendor coordination, and go-live preparation.',
    capabilities: [
      'Migration scope classification (Phase 1 / Phase 2)',
      'Requirements validation & FRD review',
      'UAT coordination & go-live readiness',
      'Post-launch stabilization support',
      'Legacy platform deconversion planning',
      'Multi-vendor RAID management & escalation',
      'Schedule & estimate coordination with the project team',
      'Weekly status reporting & PMO alignment',
    ],
    icon: (
      <Image src="/logos/veripark.svg" alt="VeriPark logo" className="w-10 h-10 object-contain" loading="lazy" decoding="async" width={40} height={40} />
    ),
  },
  {
    title: 'Backbase Business Analysis',
    description:
      'Senior business analysis on Backbase projects, from pre-sales scoping to post-sales support, with a focus on commercial banking digital channels.',
    capabilities: [
      'Business & technical requirements gathering',
      'Scope identification and management',
      'Pre-sales support',
      'Post-sales support',
      'Advice on platform configuration',
      'UAT coordination and testing',
    ],
    icon: (
      <Image src="/logos/backbase.jpg" alt="Backbase logo" width={40} height={40} className="object-contain" />
    ),
  },
  {
    title: 'Salesforce Financial Services Cloud',
    description:
      'Business analysis and coordination for credit unions — requirements, stakeholder management, data quality, and case management. SF certified, currently working with multiple Canadian credit unions.',
    capabilities: [
      'Advice on Financial Services Cloud configuration',
      'Requirements for case management & workflow automation',
      'Data quality frameworks & deduplication',
      'Requirements coordination & stakeholder management',
      'User training & adoption support',
    ],
    icon: (
      <Image src="/logos/salesforce.svg" alt="Salesforce logo" className="w-10 h-10 object-contain" loading="lazy" decoding="async" width={40} height={40} />
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">

        <FadeIn>
          <div className="max-w-3xl mb-16 space-y-4">
            <span className="text-xs font-bold tracking-widest text-glacier-700 uppercase">
              Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight leading-tight">
              What I do
            </h2>
            <p className="text-dark-gray text-lg">
              I help credit unions and banks migrate to modern digital banking platforms. As a senior business analyst, I turn business needs into clear requirements, help build schedules and estimates, and keep scope and vendors coordinated. I do this as part of the project team, from Discovery to go-live.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
{SERVICES_DATA.map((service, idx) => (
               <FadeIn key={idx} delay={idx * 0.15}>
                 <motion.div
                   className="group bg-off-white rounded-2xl p-8 border border-gray-100 flex flex-col h-full"
                 >
                   <div className="space-y-6">
                     <motion.div
                       whileHover={{ scale: 1.05 }}
                       transition={{ duration: 0.3 }}
                       className="h-14 w-14 rounded-xl bg-navy/5 flex items-center justify-center transition-colors group-hover:bg-glacier/10"
                     >
                       {service.icon}
                     </motion.div>

                     <div className="space-y-3">
                       <motion.h3
                         whileHover={{ 
                           color: '#2b5682'
                         }}
                         className="text-xl font-bold text-navy group-hover:text-glacier-700 transition-colors duration-200"
                       >
                         {service.title}
                       </motion.h3>
                       <p className="text-sm sm:text-base text-dark-gray leading-relaxed">
                         {service.description}
                       </p>
                     </div>

                     <div className="pt-2">
                       <div className="text-xs font-bold text-navy uppercase tracking-wider mb-3">
                         What I help with
                       </div>
                       <ul className="space-y-2">
                         {service.capabilities.map((cap, capIdx) => (
                           <motion.li
                             key={capIdx}
                             whileHover={{ 
                               x: 2
                             }}
                             transition={{ duration: 0.2 }}
                             className="flex items-center gap-2 text-sm text-dark-gray"
                           >
                             <span className="h-1.5 w-1.5 rounded-full bg-glacier shrink-0" />
                             <span>{cap}</span>
                           </motion.li>
                         ))}
                       </ul>
                     </div>
                   </div>
                 </motion.div>
               </FadeIn>
             ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-8 rounded-2xl bg-navy p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-bold tracking-widest text-glacier-300 uppercase">
                Also for BC small businesses
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                AI assistant setup
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                I connect an AI assistant to your email, calendar and files, set it up for the way you work, and train you to use it. Fixed prices from $850 + GST.
              </p>
            </div>
            <a
              href="/ai-savings"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-glacier-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-glacier-700 focus-visible:ring-2 focus-visible:ring-glacier focus-visible:ring-offset-2 focus-visible:ring-offset-navy focus:outline-none"
            >
              Estimate your time savings →
            </a>
          </div>
        </FadeIn>

      </div>
    </section>
  )
}

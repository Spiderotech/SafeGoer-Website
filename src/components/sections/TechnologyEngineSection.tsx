import { motion } from 'framer-motion'
import {
  CircleDot,
  Database,
  FileText,
  Globe2,
  Link,
  Lock,
  ShieldCheck,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Container } from '../ui/Container'

const engineStats = [
  {
    value: '8+',
    label: 'Security Modules Working Together',
    icon: ShieldCheck,
    color: 'text-[#2F7CFF]',
  },
  {
    value: '5',
    label: 'Risk Levels From Very Safe to Dangerous',
    icon: CircleDot,
    color: 'text-[#22C55E]',
  },
  {
    value: 'Privacy First',
    label: 'Your Data is Never Stored or Shared',
    icon: Lock,
    color: 'text-[#10B981]',
  },
  {
    value: 'Trusted',
    label: 'By Thousands Every Day',
    icon: ShieldCheck,
    color: 'text-[#2F7CFF]',
  },
]

const pipeline = [
  {
    title: 'Input Received',
    body: 'User submits a URL, message, email or QR code.',
    icon: Link,
  },
  {
    title: 'Type Detection',
    body: 'We identify the type of content (URL, SMS, Email, QR).',
    icon: Globe2,
  },
  {
    title: 'Multi-Layer Analysis',
    body: '8+ modules analyze the content for malicious signals.',
    icon: ShieldCheck,
  },
  {
    title: 'Risk Scoring',
    body: 'Results are combined to generate a safety score.',
    icon: Database,
  },
  {
    title: 'Threat Assessment',
    body: 'Risk level is classified from Very Safe to Dangerous.',
    icon: ShieldCheck,
    active: true,
  },
  {
    title: 'Smart Recommendations',
    body: 'Actionable advice is provided to keep you safe.',
    icon: FileText,
  },
]

export function TechnologyEngineSection() {
  return (
    <section id="technology" className="bg-[#020612] pb-8">
      <Container className="max-w-[116rem]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative overflow-hidden rounded-[2rem] border border-[#1D4ED8]/34 bg-[#071126]/82 p-6 shadow-[0_35px_110px_rgba(0,0,0,0.34)] md:p-7"
        >
          <div className="absolute inset-y-0 right-0 w-1/2 opacity-35 [background-image:radial-gradient(circle,rgba(37,99,235,0.65)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(circle_at_70%_58%,black,transparent_65%)]" />
          <div className="absolute bottom-0 right-0 h-48 w-3/5 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.26),transparent_70%)]" />

          <div className="relative z-10 grid gap-8 xl:grid-cols-[0.66fr_1.34fr] xl:items-center">
            <motion.div variants={fadeUp} className="xl:border-r xl:border-white/14 xl:pr-8">
              <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.04em] text-[#38BDF8]">
                Our Technology
              </span>
              <h2 className="mt-4 max-w-xl text-2xl font-bold leading-tight tracking-[-0.04em] text-white md:text-[1.9rem]">
                Powered by an Advanced Multi-Layer{' '}
                <span className="text-[#2F7CFF]">Detection Engine</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/68">
                SafeGoer analyzes every detail using 8+ specialized security
                modules to deliver accurate results you can trust.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {engineStats.map((stat) => (
                  <div
                    key={stat.value + stat.label}
                    className="flex min-h-[6.25rem] gap-4 rounded-2xl border border-white/8 bg-white/[0.035] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#2563EB]/35 bg-[#08245A]/70">
                      <stat.icon aria-hidden="true" className={stat.color} size={24} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xl font-bold leading-none text-white">
                        {stat.value}
                      </span>
                      <span className="mt-2 block text-sm leading-5 text-white/62">
                        {stat.label}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex h-full flex-col justify-center">
              <h3 className="text-center text-lg font-semibold text-[#BFDBFE]">
                How Our Detection Engine Works
              </h3>

              <div className="relative mt-7 grid gap-5 md:grid-cols-3 xl:grid-cols-6">
                <div className="absolute left-8 right-8 top-8 hidden h-px bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#2563EB] xl:block" />
                {pipeline.map((step) => (
                  <div key={step.title} className="relative text-center">
                    <div
                      className={
                        step.active
                          ? 'relative z-10 mx-auto grid size-16 place-items-center rounded-full border border-[#22C55E] bg-[#063B2A] text-[#22C55E] shadow-[0_0_35px_rgba(34,197,94,0.45)]'
                          : 'relative z-10 mx-auto grid size-16 place-items-center rounded-full border border-[#2563EB] bg-[#08245A] text-[#3B82F6] shadow-[0_0_28px_rgba(37,99,235,0.34)]'
                      }
                    >
                      <step.icon aria-hidden="true" size={28} />
                    </div>
                    <h4 className="mt-4 text-[0.95rem] font-bold leading-5 text-white">
                      {step.title}
                    </h4>
                    <p className="mx-auto mt-2 max-w-32 text-[0.72rem] leading-5 text-white/68">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

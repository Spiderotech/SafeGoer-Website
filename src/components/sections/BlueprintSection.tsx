import { motion } from 'framer-motion'

import type { sectionBlueprints } from '../../data/siteContent'
import { fadeUp } from '../../lib/animations'
import { Container } from '../ui/Container'
import { SectionHeader } from '../ui/SectionHeader'

type Blueprint = (typeof sectionBlueprints)[number]

type BlueprintSectionProps = {
  section: Blueprint
}

export function BlueprintSection({ section }: BlueprintSectionProps) {
  return (
    <section id={section.id} className="py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
        <SectionHeader
          eyebrow={section.eyebrow}
          title={section.title}
          body={section.body}
        />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-3xl border border-white/10 bg-[#0F172A]/70 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.24)]"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#2563EB]/15 text-[#3B82F6]">
            <section.icon aria-hidden="true" size={26} />
          </div>
          <p className="mt-8 text-sm font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
            Section slot ready
          </p>
          <p className="mt-4 text-2xl font-semibold leading-snug text-white">
            Send this section&apos;s UI design and I will replace this skeleton
            with the final responsive component.
          </p>
        </motion.div>
      </Container>
    </section>
  )
}

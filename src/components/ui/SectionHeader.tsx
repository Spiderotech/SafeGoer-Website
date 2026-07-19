import { motion } from 'framer-motion'

import { fadeUp } from '../../lib/animations'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  body?: string
}

export function SectionHeader({ eyebrow, title, body }: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="max-w-3xl"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#3B82F6]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-5xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-5 text-base leading-8 text-[#94A3B8] md:text-lg">
          {body}
        </p>
      ) : null}
    </motion.div>
  )
}

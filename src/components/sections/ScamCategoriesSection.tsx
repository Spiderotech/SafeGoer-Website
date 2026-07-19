import { motion } from 'framer-motion'
import {
  Building2,
  Landmark,
  Mail,
  MessageCircle,
  Package,
  ShoppingCart,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Container } from '../ui/Container'

const categories = [
  {
    title: 'Delivery Scams',
    body: 'Fake delivery texts and emails to steal your information.',
    icon: Package,
    color: '#8B5CF6',
  },
  {
    title: 'Banking & Payment Scams',
    body: 'Fraudulent messages and calls pretending to be your bank.',
    icon: Landmark,
    color: '#2563EB',
  },
  {
    title: 'Shopping Scams',
    body: 'Fake stores and deals that take your money and disappear.',
    icon: ShoppingCart,
    color: '#10B981',
  },
  {
    title: 'Government Scams',
    body: 'Scammers pretending to be government agencies.',
    icon: Building2,
    color: '#F59E0B',
  },
  {
    title: 'WhatsApp & Social Media Scams',
    body: 'Fraud links and fake profiles on social platforms.',
    icon: MessageCircle,
    color: '#14B8A6',
  },
  {
    title: 'Email & SMS Scams',
    body: 'Phishing emails and messages designed to trick you.',
    icon: Mail,
    color: '#A855F7',
  },
]

export function ScamCategoriesSection() {
  return (
    <section id="library" className="bg-[#020612] py-8">
      <Container className="max-w-[116rem]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-[2rem] border border-[#1D4ED8]/28 bg-[#061126]/72 px-6 py-7 text-center shadow-[0_35px_110px_rgba(0,0,0,0.28)]"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
              Scam Categories
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-white md:text-[2.35rem]">
              Stay Informed. Stay Protected.
            </h2>
            <p className="mt-3 text-base text-white/72">
              Explore the most common scam types and learn how to spot them
              before it&apos;s too late.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-6"
          >
            {categories.map((category) => (
              <motion.article
                key={category.title}
                variants={fadeUp}
                className="relative min-h-[17.5rem] overflow-hidden rounded-2xl border bg-[#071126]/88 p-5 text-center shadow-[0_22px_70px_rgba(0,0,0,0.28)]"
                style={{ borderColor: `${category.color}55` }}
              >
                <div
                  className="absolute inset-x-0 bottom-0 h-20 opacity-25"
                  style={{
                    background: `radial-gradient(circle at 50% 100%, ${category.color}, transparent 68%)`,
                  }}
                />
                <category.icon
                  className="relative z-10 mx-auto mt-2"
                  color={category.color}
                  size={48}
                  strokeWidth={2.3}
                />
                <h3 className="relative z-10 mt-6 text-base font-bold leading-5 text-white">
                  {category.title}
                </h3>
                <p className="relative z-10 mt-3 text-xs leading-5 text-white/68">
                  {category.body}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

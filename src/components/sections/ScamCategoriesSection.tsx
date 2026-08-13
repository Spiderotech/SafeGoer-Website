import { motion } from 'framer-motion'
import {
  Bitcoin,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Building2,
  Gift,
  Heart,
  House,
  Landmark,
  LockKeyhole,
  Mail,
  MonitorSmartphone,
  Package,
  PhoneCall,
  Plane,
  ShoppingCart,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Container } from '../ui/Container'

const categories = [
  {
    title: 'Delivery & Postal Scams',
    body: 'Fake courier texts, missed package notices, customs fees, and tracking links.',
    examples: ['Fake delivery fee', 'Missed parcel link', 'Address update trap'],
    icon: Package,
    color: '#FACC15',
  },
  {
    title: 'Banking & Payment Scams',
    body: 'Fraud alerts, fake bank calls, payment verification links, and OTP theft.',
    examples: ['OTP request', 'Card blocked alert', 'Refund transfer fraud'],
    icon: Landmark,
    color: '#38BDF8',
  },
  {
    title: 'Government & Public Service Scams',
    body: 'Fake tax, police, visa, benefits, and public agency messages.',
    examples: ['Tax refund link', 'Fine payment threat', 'Fake benefit claim'],
    icon: Building2,
    color: '#F59E0B',
  },
  {
    title: 'Shopping & Marketplace Scams',
    body: 'Fake stores, too-good-to-be-true deals, seller fraud, and payment traps.',
    examples: ['Fake checkout', 'Marketplace deposit', 'Counterfeit listing'],
    icon: ShoppingCart,
    color: '#10B981',
  },
  {
    title: 'Email, Text & Online Scams',
    body: 'Phishing emails, SMS links, fake login pages, and social account traps.',
    examples: ['Password reset scam', 'Fake login page', 'Urgent email link'],
    icon: Mail,
    color: '#A855F7',
  },
  {
    title: 'Phone Call & Impersonation Scams',
    body: 'Callers pretending to be banks, police, support teams, or relatives.',
    examples: ['Bank agent call', 'Family emergency', 'Support impersonator'],
    icon: PhoneCall,
    color: '#FB7185',
  },
  {
    title: 'Job & Recruitment Scams',
    body: 'Fake job offers, task scams, interview fees, and work-from-home fraud.',
    examples: ['Task commission', 'Training fee', 'Fake recruiter'],
    icon: BriefcaseBusiness,
    color: '#60A5FA',
  },
  {
    title: 'Investment & Crypto Scams',
    body: 'Guaranteed returns, fake exchanges, trading groups, and wallet drainers.',
    examples: ['Crypto giveaway', 'Pump group', 'Fake investment app'],
    icon: Bitcoin,
    color: '#F97316',
  },
  {
    title: 'Romance & Relationship Scams',
    body: 'Fake relationships, emotional manipulation, gift requests, and money stories.',
    examples: ['Emergency money', 'Gift card request', 'Fake profile'],
    icon: Heart,
    color: '#EC4899',
  },
  {
    title: 'Tech Support & Device Scams',
    body: 'Fake virus warnings, remote access requests, and support payment demands.',
    examples: ['Remote desktop trap', 'Virus popup', 'Support refund'],
    icon: MonitorSmartphone,
    color: '#22D3EE',
  },
  {
    title: 'Identity Theft & Account Security Scams',
    body: 'Account takeover, verification code theft, data harvesting, and fake alerts.',
    examples: ['2FA code theft', 'Account locked', 'Document upload scam'],
    icon: LockKeyhole,
    color: '#34D399',
  },
  {
    title: 'Home, Utility & Household Scams',
    body: 'Fake utility bills, repair offers, rental listings, and household service fraud.',
    examples: ['Electricity bill threat', 'Fake rental', 'Repair deposit'],
    icon: House,
    color: '#84CC16',
  },
  {
    title: 'Travel, Ticket & Accommodation Scams',
    body: 'Fake hotel bookings, ticket resales, visa help, and travel deal traps.',
    examples: ['Fake hotel site', 'Ticket resale fraud', 'Visa agent scam'],
    icon: Plane,
    color: '#38BDF8',
  },
  {
    title: 'Prize, Lottery & Charity Scams',
    body: 'Fake winnings, donation drives, giveaway links, and advance-fee requests.',
    examples: ['Prize fee', 'Fake charity', 'Lottery message'],
    icon: Gift,
    color: '#FACC15',
  },
  {
    title: 'AI & Emerging Technology Scams',
    body: 'Deepfake voices, AI-generated messages, fake tools, and synthetic profiles.',
    examples: ['Voice clone', 'AI trading bot', 'Deepfake video'],
    icon: Bot,
    color: '#818CF8',
  },
  {
    title: 'General & Other Scams',
    body: 'A catch-all library for unusual, mixed, or newly discovered scam patterns.',
    examples: ['Unknown link', 'Suspicious QR', 'New scam pattern'],
    icon: BookOpen,
    color: '#CBD5E1',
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
            <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-white/72">
              Explore the most common scam types, warning patterns, and real
              examples SafeGoer can help users recognize before they trust.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
          >
            {categories.map((category) => (
              <motion.article
                key={category.title}
                variants={fadeUp}
                className="relative flex min-h-[20rem] flex-col overflow-hidden rounded-2xl border bg-[#071126]/88 p-5 text-left shadow-[0_22px_70px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1"
                style={{ borderColor: `${category.color}55` }}
              >
                <div
                  className="absolute inset-x-0 bottom-0 h-28 opacity-20"
                  style={{
                    background: `radial-gradient(circle at 50% 100%, ${category.color}, transparent 68%)`,
                  }}
                />
                <div className="relative z-10 flex items-start gap-4">
                  <span
                    className="grid size-13 shrink-0 place-items-center rounded-2xl border bg-white/[0.035]"
                    style={{
                      borderColor: `${category.color}55`,
                      color: category.color,
                    }}
                  >
                    <category.icon size={30} strokeWidth={2.25} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-6 text-white">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/66">
                      {category.body}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-auto pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-white/42">
                    Common examples
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.examples.map((example) => (
                      <span
                        key={example}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/66"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

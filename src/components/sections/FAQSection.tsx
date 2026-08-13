import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bell,
  ChevronDown,
  ChevronUp,
  Link,
  Mail,
  MessageCircle,
  QrCode,
  ShieldCheck,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const faqs = [
  {
    question: 'How does SafeGoer detect scams?',
    answer:
      'SafeGoer uses 8+ advanced security modules including URL analysis, domain reputation, SSL verification, safe browsing checks, and more to analyze content and provide a risk score with recommendations.',
  },
  {
    question: 'What types of content can I check?',
    answer:
      'You can check suspicious links, text messages, emails, QR codes, domains, and scam alerts before you open or share them.',
  },
  {
    question: 'Is my data stored or shared?',
    answer:
      'SafeGoer is designed with privacy in mind. Your checks are handled for safety analysis, and personal content should never be sold or shared for advertising.',
  },
  {
    question: 'Does SafeGoer work offline?',
    answer:
      'Saved guidance and previous results can be available offline, but live threat checks need an internet connection to compare against fresh scam signals.',
  },
  {
    question: 'How accurate is the risk score?',
    answer:
      'The score combines multiple security signals to give clear guidance. No scanner is perfect, so SafeGoer pairs every score with reasons and next steps.',
  },
  {
    question: 'Is SafeGoer free to use?',
    answer:
      'SafeGoer can support a free download experience, with pricing or premium plans ready to be added when your final product model is confirmed.',
  },
]

const capabilityCards = [
  {
    label: 'URL & Link Scanning',
    icon: Link,
    color: 'text-[#2F7CFF]',
    bg: 'bg-[#2563EB]/12',
  },
  {
    label: 'QR Code Analysis',
    icon: QrCode,
    color: 'text-[#A855F7]',
    bg: 'bg-[#7C3AED]/12',
  },
  {
    label: 'Email Detection',
    icon: Mail,
    color: 'text-[#22C55E]',
    bg: 'bg-[#22C55E]/12',
  },
  {
    label: 'SMS Scanning',
    icon: MessageCircle,
    color: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/12',
  },
  {
    label: 'Real-time Alerts',
    icon: Bell,
    color: 'text-[#EF4444]',
    bg: 'bg-[#EF4444]/12',
  },
  {
    label: 'Threat Assessment',
    icon: ShieldCheck,
    color: 'text-[#22C55E]',
    bg: 'bg-[#22C55E]/12',
  },
]

const supportEmail = 'support@safegoer.com'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-[#020612] py-8">
      <Container className="max-w-[116rem]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-[2rem] border border-[#1D4ED8]/26 bg-[#071126]/72 p-6 md:p-7"
        >
          <motion.div variants={fadeUp} className="text-center">
            <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-white md:text-[2.35rem]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-white/70 md:text-base">
              Everything you need to know about SafeGoer.
            </p>
          </motion.div>

          <div className="mt-7 grid gap-8 xl:grid-cols-[0.9fr_1fr]">
            <motion.div variants={staggerContainer} className="space-y-3">
              {faqs.map((item, index) => {
                const isOpen = openIndex === index
                const answerId = `faq-answer-${index}`

                return (
                  <motion.article
                    key={item.question}
                    variants={fadeUp}
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#08152D]/90 shadow-[0_18px_42px_rgba(0,0,0,0.18)] transition duration-200 hover:border-[#2563EB]/32"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-5 p-4 text-left"
                    >
                      <span className="text-base font-bold text-white">
                        {item.question}
                      </span>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.04] text-white/80">
                        {isOpen ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </span>
                    </button>
                    {isOpen ? (
                      <motion.p
                        id={answerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="max-w-3xl px-4 pb-4 text-sm leading-6 text-white/70"
                      >
                        {item.answer}
                      </motion.p>
                    ) : null}
                  </motion.article>
                )
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="grid content-start gap-4">
              <div className="relative overflow-hidden rounded-[1.7rem] border border-[#2563EB]/24 bg-[#07152D]/88 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.2)] md:p-5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_38%_18%,rgba(37,99,235,0.28),transparent_34%),radial-gradient(circle_at_82%_70%,rgba(34,197,94,0.12),transparent_36%)]" />
                <div className="relative grid items-stretch gap-4 lg:grid-cols-[0.72fr_1fr]">
                  <div className="grid place-items-center rounded-[1.35rem] border border-[#2563EB]/20 bg-[#020A1C]/58 p-5 text-center">
                    <div className="relative grid size-40 place-items-center rounded-full border border-[#2563EB]/35 bg-[#0A1C3D]/80 shadow-[0_0_60px_rgba(37,99,235,0.24)]">
                      <div className="absolute inset-5 rounded-full border border-[#22C55E]/18" />
                      <ShieldCheck
                        className="text-[#1463FF] drop-shadow-[0_0_34px_rgba(37,99,235,0.75)]"
                        size={104}
                        strokeWidth={1.65}
                      />
                    </div>
                    <p className="mt-4 text-lg font-bold text-white">
                      6 Protection Channels
                    </p>
                    <p className="mt-1 max-w-60 text-sm leading-6 text-white/62">
                      Every check is reviewed across the signals users ask about most.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {capabilityCards.map((card) => (
                      <div
                        key={card.label}
                        className="flex min-h-20 items-center gap-3 rounded-2xl border border-white/10 bg-[#0A1832]/82 p-3 shadow-[0_14px_36px_rgba(0,0,0,0.16)]"
                      >
                        <span
                          className={`grid size-11 shrink-0 place-items-center rounded-xl ${card.bg}`}
                        >
                          <card.icon className={card.color} size={23} />
                        </span>
                        <span className="text-sm font-bold leading-5 text-white">
                          {card.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#2563EB]/30 bg-[#08152D]/92 p-4 shadow-[0_20px_60px_rgba(37,99,235,0.14)]">
                <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_70%_50%,rgba(37,99,235,0.24),transparent_62%)]" />
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl bg-[#FACC15] text-black shadow-[0_0_28px_rgba(250,204,21,0.28)]">
                      <Mail size={24} />
                    </span>
                    <span>
                      <span className="block text-base font-bold text-white">
                        Still have questions?
                      </span>
                      <span className="mt-1 block text-sm text-white/68">
                        Email our support team at{' '}
                        <span className="font-semibold text-[#60A5FA]">
                          {supportEmail}
                        </span>
                      </span>
                    </span>
                  </div>
                  <Button
                    href={`mailto:${supportEmail}?subject=SafeGoer%20Support%20Request`}
                    className="min-h-11 gap-4 rounded-xl px-5"
                  >
                    Contact Support
                    <ArrowRight size={18} />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

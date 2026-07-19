import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Check,
  CircleDollarSign,
  UserRoundX,
  X,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Container } from '../ui/Container'

const problemImpacts = [
  {
    title: 'Steal Personal Information',
    body: 'Identity theft and data misuse',
    icon: UserRoundX,
    color: 'text-[#FB7185]',
    bg: 'from-[#EF4444]/35 to-[#7F1D1D]/35',
  },
  {
    title: 'Financial Loss',
    body: 'Fraudulent transactions and empty accounts',
    icon: CircleDollarSign,
    color: 'text-[#FACC15]',
    bg: 'from-[#F59E0B]/35 to-[#78350F]/35',
  },
  {
    title: 'Emotional Stress',
    body: 'Anxiety, worry and time-consuming recovery',
    icon: AlertTriangle,
    color: 'text-[#A78BFA]',
    bg: 'from-[#8B5CF6]/35 to-[#3B0764]/35',
  },
]

const badSignals = ['Fake domain', 'Shortened link', 'Data stealing attempt']
const risks = [
  'Known phishing domain',
  'URL redirects to suspicious site',
  'Tries to steal personal information',
]

export function ProblemSection() {
  return (
    <section id="problem" className="bg-[#020612] pb-10">
      <Container className="max-w-[108rem]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-8 rounded-[2rem] border border-[#1D4ED8]/32 bg-[#071126]/82 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-10 xl:grid-cols-[1.25fr_0.56fr_3rem_0.78fr] xl:items-center"
        >
          <motion.div variants={fadeUp}>
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[#FB5E6B]">
              The Problem
            </p>
            <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.035em] text-white md:text-[2.4rem] md:leading-tight">
              Scammers are getting smarter.
              <span className="mt-3 block text-[#FF6B7D]">
                One click can cost you everything.
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/72 md:text-lg">
              Fake links, phishing messages and fraudulent QR codes are
              designed to look real and trick you in seconds. Don&apos;t let
              your guard down.
            </p>

            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {problemImpacts.map((item, index) => (
                <div
                  key={item.title}
                  className="md:border-r md:border-white/12 md:pr-7 md:last:border-r-0"
                >
                  <span
                    className={`grid size-13 place-items-center rounded-full border border-white/15 bg-gradient-to-br ${item.bg}`}
                  >
                    <item.icon aria-hidden="true" className={item.color} size={24} />
                  </span>
                  <h3 className="mt-5 max-w-40 text-base font-bold leading-6 text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/58">
                    {item.body}
                  </p>
                  {index === problemImpacts.length - 1 ? null : null}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-[#1D4ED8]/36 bg-[#0B1834]/82 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
          >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">
                  Suspicious Message
                </h3>
                <span className="grid size-8 place-items-center rounded-full bg-[#EF4444] font-bold">
                  !
                </span>
              </div>
              <div className="mt-5 rounded-2xl bg-white/[0.06] p-4 text-sm font-medium leading-6 text-white">
                Royal Mail: Your package delivery failed. Please update your
                address to reschedule.
                <span className="mt-1 block text-[#38BDF8] underline">
                  bit.ly/ryml-delivery
                </span>
              </div>
              <div className="mt-4 rounded-2xl border border-white/8 bg-[#071126] p-4">
                <p className="text-sm font-semibold text-[#FF5F6D]">
                  Looks Real. But It&apos;s Not.
                </p>
                <div className="mt-4 space-y-3">
                  {badSignals.map((item) => (
                    <SignalRow key={item} label={item} />
                  ))}
                </div>
              </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="hidden items-center justify-center xl:flex"
          >
            <span className="h-px w-full border-t border-dashed border-[#EF4444]" />
            <span className="-ml-2 text-[#EF4444]">▶</span>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-[#1D4ED8]/36 bg-[#0B1834]/82 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
          >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">
                  SafeGoer Analysis
                </h3>
                <span className="grid size-10 place-items-center rounded-2xl bg-[#16A34A] text-white">
                  <Check aria-hidden="true" />
                </span>
              </div>
              <div className="mt-6 flex items-center gap-5">
                <div className="grid size-24 shrink-0 place-items-center rounded-full border-[7px] border-[#FB4E5F] text-center shadow-[0_0_24px_rgba(239,68,68,0.32)]">
                  <div>
                    <div className="text-4xl font-extrabold text-[#FF6575]">
                      18
                    </div>
                    <div className="text-sm text-white">/100</div>
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#FF5F6D]">
                    Dangerous
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white">
                    This link is risky. Avoid opening it.
                  </p>
                  <span className="mt-3 inline-flex rounded-full bg-[#8E2732] px-4 py-2 text-sm font-semibold text-white">
                    High Risk
                  </span>
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-white/8 bg-[#071126] p-4">
                <p className="font-semibold text-white">Top Risks Found</p>
                <div className="mt-4 space-y-3">
                  {risks.map((item) => (
                    <SignalRow key={item} label={item} />
                  ))}
                </div>
              </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

function SignalRow({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-white/86">
      <span className="grid size-5 place-items-center rounded-full bg-[#EF4444] text-white">
        <X aria-hidden="true" size={13} />
      </span>
      {label}
    </div>
  )
}

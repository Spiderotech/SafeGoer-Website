import type { ReactNode } from 'react'

import { motion } from 'framer-motion'
import { Check, Link, QrCode, ScanLine } from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Container } from '../ui/Container'

const recommendations = [
  'Domain is safe',
  'SSL certificate is valid',
  'No suspicious redirects',
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#020612] mt-7 pb-8">
      <Container className="max-w-[116rem]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-[2rem] border border-[#1D4ED8]/45 bg-[#061433]/90 px-7 py-7 shadow-[0_35px_110px_rgba(0,0,0,0.38)] md:px-10"
        >
          <motion.div variants={fadeUp} className="text-center">
            <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
              How It Works
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-white md:text-[2.15rem]">
              Powerful Protection in 3 Simple Steps
            </h2>
            <p className="mt-2 text-base text-white/70">
              Check anything. Get instant results. Stay safe.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="mt-7 grid gap-5 lg:grid-cols-3"
          >
            <StepCard
              number="1"
              title="Submit"
              body="Paste a link, message, email or scan a QR code. We'll handle the rest."
            >
              <SubmitPreview />
            </StepCard>

            <StepCard
              number="2"
              title="Analyze"
              body="Our advanced engine runs 8+ security modules to detect threats and scams."
            >
              <AnalysisPreview />
            </StepCard>

            <StepCard
              number="3"
              title="Get Results"
              body="Receive a safety score, risk level, and actionable recommendations."
            >
              <ResultPreview />
            </StepCard>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

function StepCard({
  number,
  title,
  body,
  children,
}: {
  number: string
  title: string
  body: string
  children: ReactNode
}) {
  return (
    <motion.article
      variants={fadeUp}
      className="relative flex min-h-[21.5rem] flex-col overflow-hidden rounded-3xl border border-[#2563EB]/24 bg-[#08152D]/82 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.18)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_12%,rgba(37,99,235,0.22),transparent_34%),radial-gradient(circle_at_78%_72%,rgba(34,197,94,0.08),transparent_30%)]" />
      <div className="relative flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#FACC15] text-base font-bold text-black shadow-[0_0_28px_rgba(250,204,21,0.28)]">
          {number}
        </span>
        <div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/66">
            {body}
          </p>
        </div>
      </div>
      <div className="relative mt-5 flex flex-1 items-stretch justify-center rounded-[1.4rem] border border-white/8 bg-[#020A1C]/36 p-4">
        {children}
      </div>
    </motion.article>
  )
}

function ResultPreview() {
  return (
    <div className="flex h-full min-h-[20rem] w-full max-w-sm flex-col rounded-3xl border border-white/10 bg-[#0A1832]/88 p-5">
      <div className="flex items-center gap-4">
        <div className="grid size-20 shrink-0 place-items-center rounded-full border-[6px] border-[#22C55E] text-center shadow-[0_0_26px_rgba(34,197,94,0.18)]">
          <div>
            <div className="text-3xl font-extrabold text-white">92</div>
            <div className="text-xs text-white">/100</div>
          </div>
        </div>
        <div>
          <p className="font-bold text-[#22C55E]">Very Safe</p>
          <p className="mt-2 text-xs leading-5 text-white/72">
            No threats detected. You can continue safely.
          </p>
        </div>
      </div>
      <p className="mt-5 text-sm font-semibold text-white">Recommendations</p>
      <div className="mt-3 space-y-3">
        {recommendations.map((item) => (
          <div key={item} className="flex items-center gap-2 text-xs text-white/82">
            <span className="grid size-5 place-items-center rounded-full border border-[#22C55E] text-[#22C55E]">
              <Check aria-hidden="true" size={13} />
            </span>
            {item}
          </div>
        ))}
      </div>
      <div className="mt-auto grid grid-cols-2 gap-3 pt-4">
        <div className="rounded-2xl border border-[#22C55E]/18 bg-[#22C55E]/8 p-3">
          <p className="text-[0.68rem] uppercase tracking-[0.08em] text-white/48">
            Risk Level
          </p>
          <p className="mt-1 text-sm font-bold text-[#22C55E]">Low Risk</p>
        </div>
        <div className="rounded-2xl border border-[#2563EB]/20 bg-[#2563EB]/8 p-3">
          <p className="text-[0.68rem] uppercase tracking-[0.08em] text-white/48">
            Action
          </p>
          <p className="mt-1 text-sm font-bold text-white">Safe to Open</p>
        </div>
      </div>
    </div>
  )
}

function SubmitPreview() {
  return (
    <div className="flex h-full min-h-[20rem] w-full max-w-sm flex-col rounded-3xl border border-white/10 bg-[#0A1832]/88 p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-white">Content Received</p>
          <p className="mt-1 text-xs text-white/54">Link, message, email or QR</p>
        </div>
        <span className="grid size-11 place-items-center rounded-2xl bg-[#1463FF]/18 text-[#60A5FA]">
          <ScanLine size={23} />
        </span>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-[#071126]/88 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3 py-3 text-xs text-white/72">
          <Link size={15} className="text-[#60A5FA]" />
          https://suspicious.link
        </div>
        <button className="mt-3 min-h-10 w-full rounded-xl bg-[#FACC15] text-sm font-bold text-black shadow-[0_0_26px_rgba(250,204,21,0.28)]">
          Analyze
        </button>
      </div>

      <div className="mt-auto grid grid-cols-[1fr_auto] items-center gap-3 rounded-2xl border border-[#2563EB]/22 bg-[#061126]/72 p-3">
        <p className="text-xs leading-5 text-white/66">
          QR scans and pasted content follow the same secure check flow.
        </p>
        <span className="grid size-14 place-items-center rounded-2xl border border-white/10 bg-[#0B1834] text-[#93C5FD]">
          <QrCode size={34} />
        </span>
      </div>
    </div>
  )
}

function AnalysisPreview() {
  return (
    <div className="flex h-full min-h-[20rem] w-full max-w-sm flex-col rounded-3xl border border-white/10 bg-[#0A1832]/88 p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-white">Engine Analysis</p>
          <p className="mt-1 text-xs text-white/54">8+ security modules active</p>
        </div>
        <span className="rounded-full border border-[#22C55E]/28 bg-[#22C55E]/12 px-3 py-1 text-xs font-bold text-[#4ADE80]">
          Running
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-[#2563EB]/22 bg-[#061126]/78 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
        <div className="mt-4 space-y-3">
          {[
            ['Threat signals', 'w-[88%]', 'bg-[#2F7CFF]'],
            ['Domain trust', 'w-[74%]', 'bg-[#22C55E]'],
            ['Content risk', 'w-[62%]', 'bg-[#F59E0B]'],
          ].map(([label, width, color]) => (
            <div key={label as string}>
              <div className="mb-1.5 flex items-center justify-between text-[0.68rem] text-white/58">
                <span>{label as string}</span>
                <span>Scanning</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className={`h-full rounded-full ${color as string} shadow-[0_0_18px_currentColor] ${width as string}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto grid gap-2 pt-4">
        {['URL reputation', 'SSL status', 'Redirect behavior'].map((item) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.04] px-3 py-2 text-xs text-white/72"
          >
            {item}
            <Check size={14} className="text-[#22C55E]" />
          </div>
        ))}
      </div>
    </div>
  )
}

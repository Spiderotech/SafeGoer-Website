import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Lightbulb,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const riskLevels = [
  {
    title: 'Very Safe',
    range: '81 - 100',
    body: 'No threats detected. You can continue safely.',
    icon: ShieldCheck,
    color: '#22C55E',
  },
  {
    title: 'Safe',
    range: '61 - 80',
    body: 'Minor issues found. Exercise normal caution.',
    icon: ShieldCheck,
    color: '#3B82F6',
  },
  {
    title: 'Medium Risk',
    range: '41 - 60',
    body: 'Some suspicious elements detected. Be careful.',
    icon: ShieldAlert,
    color: '#FACC15',
  },
  {
    title: 'High Risk',
    range: '21 - 40',
    body: 'High probability of scam or fraud. Avoid it.',
    icon: ShieldAlert,
    color: '#F97316',
  },
  {
    title: 'Dangerous',
    range: '0 - 20',
    body: 'Very high risk. Do not proceed.',
    icon: ShieldX,
    color: '#EF4444',
  },
]

export function SafetyScoreSection() {
  return (
    <section id="safety-score" className="bg-[#020612] py-10">
      <Container className="max-w-[116rem]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-[2rem] border border-[#1D4ED8]/28 bg-[#071126]/55 px-7 py-7 shadow-[0_35px_110px_rgba(0,0,0,0.32)] md:px-10"
        >
          <motion.div variants={fadeUp} className="text-center">
            <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
              Safety Score
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-white md:text-[2.45rem]">
              Know the Risk. Make the Right Move.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/72 md:text-base">
              SafeGoer analyzes content and gives you a clear safety score with
              easy-to-understand risk levels and actionable recommendations.
            </p>
          </motion.div>

          <div className="mt-7 grid items-center gap-8 xl:grid-cols-[0.7fr_1.55fr]">
            <motion.div
              variants={fadeUp}
              className="grid min-h-[19rem] place-items-center rounded-3xl border border-[#1D4ED8]/34 bg-[#071126]/86 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.32)]"
            >
              <div className="relative grid size-56 place-items-center rounded-full">
                <div className="absolute inset-0 rounded-full border-[14px] border-[#17243E]" />
                <div className="absolute inset-0 rounded-full border-[14px] border-transparent border-l-[#22C55E] border-t-[#22C55E] [transform:rotate(-34deg)]" />
                <div className="absolute inset-0 rounded-full border-[14px] border-transparent border-r-[#EF4444] border-t-[#FACC15] [transform:rotate(26deg)]" />
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-white">92</div>
                  <p className="mt-3 text-xl font-bold text-[#4ADE80]">
                    Very Safe
                  </p>
                  <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/82">
                    <Check className="text-[#22C55E]" size={16} />
                    No threats detected
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="text-xl font-bold text-white md:text-2xl">
                5 Risk Levels. Instantly Understand What It Means.
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {riskLevels.map((level) => (
                  <div
                    key={level.title}
                    className="rounded-2xl border bg-[#071126]/86 p-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                    style={{
                      borderColor: `${level.color}55`,
                      boxShadow: `inset 0 -3px 0 ${level.color}`,
                    }}
                  >
                    <level.icon
                      className="mx-auto"
                      color={level.color}
                      size={42}
                      strokeWidth={2.4}
                    />
                    <h4 className="mt-4 text-base font-bold" style={{ color: level.color }}>
                      {level.title}
                    </h4>
                    <p className="mt-2 text-sm font-semibold text-white/84">
                      {level.range}
                    </p>
                    <p className="mt-3 text-xs leading-5 text-white/66">
                      {level.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0B1834]/86 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#FACC15] text-black">
                    <Lightbulb size={20} />
                  </span>
                  <p className="max-w-md text-sm font-semibold leading-6 text-white md:text-base">
                    We don&apos;t just give you a score, we tell you why and
                    what to do next.
                  </p>
                </div>
                <Button href="#safety-score" className="min-h-11 gap-3 rounded-xl px-5">
                  Learn More About Scores
                  <ArrowRight size={18} />
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

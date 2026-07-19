import { motion } from 'framer-motion'
import {
  Download,
  Globe,
  MonitorSmartphone,
  ShieldCheck,
} from 'lucide-react'

import { fadeUp } from '../../lib/animations'
import { Container } from '../ui/Container'

const trustNotes = [
  { label: 'Free to Download', icon: Download },
  { label: 'Works on All Devices', icon: MonitorSmartphone },
  { label: 'Your Safety is Our Priority', icon: ShieldCheck },
]

export function DownloadSection() {
  return (
    <section id="download" className="bg-[#020612] pb-10 pt-0">
      <Container className="max-w-[116rem]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative grid min-h-[24rem] overflow-hidden rounded-[2rem] border border-[#1D4ED8]/28 bg-[#071126] p-7 md:p-9 xl:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_55%,rgba(37,99,235,0.42),transparent_34%)]" />
          <div className="absolute bottom-0 right-0 h-60 w-3/5 opacity-50 [background-image:radial-gradient(circle,rgba(37,99,235,0.9)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />

          <div className="relative z-10 flex flex-col justify-center">
            <span className="inline-flex w-fit rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
              Get SafeGoer Now
            </span>
            <h2 className="mt-4 max-w-xl text-4xl font-bold leading-tight tracking-[-0.05em] text-white md:text-[2.8rem]">
              Stay One Step Ahead of{' '}
              <span className="text-[#2F7CFF]">Scammers.</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/72">
              Download SafeGoer and protect yourself, your family and your
              money before it&apos;s too late.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <StoreBadge title="Download on the" brand="App Store" />
              <StoreBadge title="GET IT ON" brand="Google Play" />
            </div>

            <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-3">
              {trustNotes.map((note) => (
                <div
                  key={note.label}
                  className="flex min-h-16 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#0B1834] text-white shadow-[0_0_18px_rgba(37,99,235,0.18)]">
                    <note.icon size={19} />
                  </span>
                  <span className="text-xs font-semibold leading-5 text-white/76">
                    {note.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

         
        </motion.div>
      </Container>
    </section>
  )
}

function StoreBadge({
  title,
  brand,
  icon: Icon,
}: {
  title: string
  brand: string
  icon?: typeof Globe
}) {
  return (
    <button className="flex min-h-12 items-center gap-3 rounded-xl border border-white/28 bg-black/55 px-4 text-left text-white">
      {Icon ? <Icon size={22} /> : <span className="text-2xl">▶</span>}
      <span>
        <span className="block text-[0.65rem] font-semibold uppercase text-white/80">
          {title}
        </span>
        <span className="block text-lg font-bold leading-none">{brand}</span>
      </span>
    </button>
  )
}

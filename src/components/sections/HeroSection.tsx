import { motion } from 'framer-motion'
import {
  Bell,
  Check,
  Download,
  Gauge,
  Globe2,
  Grid2X2,
  LockKeyhole,
  Mail,
  Play,
  QrCode,
  Search,
  ShieldCheck,
  Siren,
  UsersRound,
  Zap,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import logo from '../../assets/logo1.png'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const leftCards = [
  {
    title: 'URL Check',
    body: 'Instant link analysis',
    icon: ShieldCheck,
    tone: 'from-[#22C55E] to-[#0F8F52]',
  },
  {
    title: 'SMS & Email',
    body: 'Detect phishing messages',
    icon: Mail,
    tone: 'from-[#3B82F6] to-[#174EE7]',
  },
  {
    title: 'QR Scanner',
    body: 'Scan and verify QR codes',
    icon: QrCode,
    tone: 'from-[#8B5CF6] to-[#4F20D9]',
  },
  {
    title: 'Scam Alerts',
    body: 'Real-time scam warnings',
    icon: Siren,
    tone: 'from-[#EF4444] to-[#B91C1C]',
  },
]

const rightCards = [
  { title: 'Safe Browsing', body: 'Protected', icon: Globe2 },
  { title: 'SSL Verified', body: 'Secure Connection', icon: LockKeyhole },
  { title: 'Threat Scanned', body: '8+ Modules', icon: Search },
  { title: 'Real-time', body: 'Protection', icon: Zap },
]

const heroStats = [
  {
    value: '8+',
    label: 'Threat Analysis Modules',
    icon: ShieldCheck,
    color: 'text-[#2F7CFF]',
    glow: 'from-[#2563EB]/26 to-[#2563EB]/6',
    ring: 'border-[#2563EB]/34',
  },
  {
    value: '6+',
    label: 'Scam Categories Covered',
    icon: Grid2X2,
    color: 'text-[#10B981]',
    glow: 'from-[#10B981]/24 to-[#10B981]/5',
    ring: 'border-[#10B981]/30',
  },
  {
    value: '5',
    label: 'Risk Levels Detection',
    icon: Gauge,
    color: 'text-[#F59E0B]',
    glow: 'from-[#F59E0B]/24 to-[#F59E0B]/5',
    ring: 'border-[#F59E0B]/30',
  },
  {
    value: '24/7',
    label: 'Real-time Scam Alerts',
    icon: Bell,
    color: 'text-[#EF4444]',
    glow: 'from-[#EF4444]/22 to-[#EF4444]/5',
    ring: 'border-[#EF4444]/30',
  },
  {
    value: '25K+',
    label: 'Users Protected And Growing',
    icon: UsersRound,
    color: 'text-[#8B5CF6]',
    glow: 'from-[#8B5CF6]/24 to-[#8B5CF6]/5',
    ring: 'border-[#8B5CF6]/30',
  },
]

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden pt-20">
      <div className="absolute inset-0 -z-20 bg-[#020612]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_35%,rgba(37,99,235,0.33),transparent_30%),radial-gradient(circle_at_16%_55%,rgba(20,184,166,0.09),transparent_28%),linear-gradient(180deg,#020612_0%,#06102B_58%,#020612_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[42rem] bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.28),transparent_62%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.22] [background-image:linear-gradient(rgba(37,99,235,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.25)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_76%_70%,black,transparent_58%)]" />

      <Container className="relative grid min-h-[610px] items-center gap-8 pb-3 pt-8 lg:grid-cols-[0.82fr_1.18fr] lg:pb-0">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-20 max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-3 rounded-full border border-[#2563EB]/55 bg-[#071B3C]/70 px-5 py-2.5 text-sm font-semibold text-[#38D8FF] shadow-[0_0_30px_rgba(37,99,235,0.22)]"
          >
            <ShieldCheck aria-hidden="true" size={20} />
            Smart Scam Protection
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-8 text-[clamp(2.75rem,13vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-white sm:text-[clamp(3.25rem,6vw,4.4rem)]"
          >
            Check Before
            <span className="mt-3 block bg-gradient-to-r from-[#67E8F9] via-[#3B82F6] to-[#1D4ED8] bg-clip-text text-transparent">
              You Trust.
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-[1.18rem] leading-[1.55] text-white/82"
          >
            Detect scam links, suspicious messages, emails and QR codes before
            they steal your money or personal information.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <Button
              href="#download"
              className="min-h-14 gap-4 rounded-xl px-6 text-lg shadow-[0_0_38px_rgba(250,204,21,0.32)]"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-black text-[#FACC15]">
                <Download aria-hidden="true" size={18} />
              </span>
              Download SafeGoer
            </Button>
            <Button
              href="#demo"
              variant="secondary"
              className="min-h-14 gap-3 rounded-xl px-6 text-lg"
            >
              <span className="flex size-8 items-center justify-center rounded-full border border-white/80">
                <Play aria-hidden="true" size={16} fill="currentColor" />
              </span>
              Watch Demo
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-5 text-white"
          >
            <div className="flex items-center">
              {['#F2C197', '#DFA37B', '#F0B46B', '#95C6D8', '#E6A98C'].map(
                (color, index) => (
                  <span
                    key={color}
                    className="-ml-2 flex size-10 items-center justify-center rounded-full border-2 border-[#071126] text-xs font-bold first:ml-0"
                    style={{ backgroundColor: color }}
                  >
                    {index + 1}
                  </span>
                ),
              )}
              <span className="-ml-1 rounded-full bg-[#FACC15] px-4 py-2.5 text-base font-bold text-black shadow-[0_0_26px_rgba(250,204,21,0.32)]">
                25K+
              </span>
            </div>
            <div className="h-9 w-px bg-white/18" />
            <div>
              <div className="text-lg tracking-[0.1em] text-[#F59E0B]">
                ★★★★★
              </div>
              <p className="mt-1 text-sm text-white/88">
                Trusted by 25,000+ users
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
          className="relative z-10 mx-auto min-h-[520px] w-full max-w-4xl"
        >
          <div className="absolute inset-x-10 bottom-7 hidden h-28 rounded-[50%] border border-[#2563EB]/38 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.3),transparent_64%)] shadow-[0_0_70px_rgba(37,99,235,0.25)] lg:block" />
          <div className="absolute left-1/2 top-10 hidden size-[28rem] -translate-x-1/2 rounded-full border border-[#2563EB]/18 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18),transparent_62%)] lg:block" />
          <div className="absolute left-1/2 top-24 hidden h-[21rem] w-[38rem] -translate-x-1/2 rounded-full border border-dashed border-[#60A5FA]/18 lg:block" />

          <div className="absolute left-0 top-14 hidden w-56 space-y-4 xl:block">
            {leftCards.map((card, index) => (
              <FloatingCard key={card.title} {...card} delay={index * 0.08} />
            ))}
          </div>

          <div className="absolute right-0 top-24 hidden w-56 space-y-4 xl:block">
            {rightCards.map((card, index) => (
              <RightSignal key={card.title} {...card} delay={index * 0.08} />
            ))}
          </div>

          <div className="absolute right-8 top-9 hidden rounded-full border border-[#2563EB]/22 bg-[#08152D]/60 px-4 py-2 text-xs font-semibold text-[#7DD3FC] shadow-[0_0_35px_rgba(37,99,235,0.16)] backdrop-blur-xl lg:block">
            Live scam shield
          </div>

          <div className="relative mx-auto w-[min(76vw,18.4rem)] rounded-[2.35rem] border-[3px] border-[#7593B8]/80 bg-black p-2 shadow-[0_30px_90px_rgba(0,0,0,0.62),0_0_58px_rgba(37,99,235,0.42)] lg:w-[19.2rem]">
            <div className="absolute left-1/2 top-3 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
            <div className="overflow-hidden rounded-[1.9rem] border border-white/10 bg-[#030817]">
              <div className="px-4 pb-4 pt-4">
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span>9:41</span>
                  <span className="tracking-[0.18em]">•••</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-base font-bold">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-black p-0.5">
                      <img src={logo} alt="" className="size-full object-contain" />
                    </span>
                    Safe<span className="text-[#FACC15]">Goer</span>
                  </div>
                  <span className="text-xl leading-none">≡</span>
                </div>

                <h2 className="mt-5 text-base font-bold text-white">
                  Check Before You Trust
                </h2>
                <p className="mt-2 text-xs leading-5 text-white/72">
                  Paste a link, message, email or scan QR code to check safety
                </p>

                <div className="mt-3 flex min-h-10 items-center justify-between rounded-xl bg-white px-3 text-xs text-[#111827]">
                  <span>https://bit.ly/claim-prize</span>
                  <span className="flex size-5 items-center justify-center rounded-full border border-[#94A3B8] text-[#64748B]">
                    ×
                  </span>
                </div>

                <button className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] text-sm font-bold text-black shadow-[0_0_28px_rgba(250,204,21,0.32)]">
                  <ShieldCheck aria-hidden="true" size={16} />
                  Analyze Now
                </button>
                <p className="mt-3 text-center text-xs text-[#7DD3FC]">
                  We&apos;ll scan it using 8+ security checks
                </p>

                <div className="mt-4 rounded-2xl border border-white/10 bg-[#0B1834]/80 p-3">
                  <div className="grid items-center gap-3 sm:grid-cols-[4rem_1fr]">
                    <div className="grid h-16 w-16 min-w-16 shrink-0 place-items-center rounded-full border-[6px] border-[#10B981] text-center shadow-[0_0_24px_rgba(16,185,129,0.28)]">
                      <div>
                        <div className="text-lg font-extrabold">92</div>
                        <div className="text-xs">/100</div>
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-bold text-[#22C55E]">
                        Very Safe
                      </p>
                      <p className="mt-2 text-xs leading-5 text-white/82">
                        This link appears to be safe. No threats detected.
                      </p>
                      <span className="mt-2 inline-flex rounded-full bg-[#14532D] px-3 py-1 text-xs text-[#BBF7D0]">
                        Low Risk
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-sm font-semibold">Top Recommendations</p>
                  <div className="mt-2.5 space-y-2">
                    {[
                      'Domain is safe and not blacklisted',
                      'SSL certificate is valid',
                      'No suspicious redirects found',
                      'No phishing or malware detected',
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-xs text-white/88"
                      >
                        <span className="grid size-5 place-items-center rounded-full border border-[#22C55E] text-[#22C55E]">
                          <Check aria-hidden="true" size={13} />
                        </span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>

      <Container className="relative z-20 mt-4 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.55, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2rem] border border-[#1D4ED8]/45 bg-[#061126]/82 p-3 shadow-[0_24px_80px_rgba(37,99,235,0.16)] backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(37,99,235,0.28),transparent_28%),radial-gradient(circle_at_86%_50%,rgba(139,92,246,0.16),transparent_28%)]" />
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/70 to-transparent" />

          <div className="relative grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className={`group relative overflow-hidden rounded-[1.35rem] border ${stat.ring} bg-[#08152D]/72 p-4 transition duration-300 hover:-translate-y-1 hover:bg-[#0B1A38]/92 hover:shadow-[0_18px_44px_rgba(37,99,235,0.18)]`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.glow} opacity-80 transition group-hover:opacity-100`}
                />
                <div className="relative flex items-center gap-4">
                  <span
                    className={`grid size-13 shrink-0 place-items-center rounded-2xl border ${stat.ring} bg-[#020A1B]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]`}
                  >
                    <stat.icon
                      aria-hidden="true"
                      className={stat.color}
                      size={31}
                      strokeWidth={2.25}
                    />
                  </span>
                  <div>
                    <div className="text-[1.8rem] font-extrabold leading-none tracking-[-0.04em] text-white">
                      {stat.value}
                    </div>
                    <p className="mt-1.5 text-sm leading-5 text-white/72">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

type FloatingCardProps = {
  title: string
  body: string
  icon: typeof ShieldCheck
  tone: string
  delay: number
}

function FloatingCard({ title, body, icon: Icon, tone, delay }: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 26 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.45 + delay, duration: 0.45, ease: 'easeOut' }}
      className="group relative ml-auto flex min-h-[4.7rem] w-56 items-center gap-3 overflow-hidden rounded-[1.35rem] border border-[#1D4ED8]/36 bg-[#08152E]/74 p-3 shadow-[0_18px_50px_rgba(0,0,0,0.22),0_0_28px_rgba(37,99,235,0.14)] backdrop-blur-xl"
    >
      <span className="absolute inset-0 bg-gradient-to-r from-[#2563EB]/16 to-transparent opacity-70 transition group-hover:opacity-100" />
      <span
        className={`relative grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${tone} text-white shadow-[0_0_22px_rgba(37,99,235,0.25)]`}
      >
        <Icon aria-hidden="true" size={24} />
      </span>
      <span className="relative">
        <span className="block text-sm font-bold text-white">{title}</span>
        <span className="mt-1 block text-xs leading-5 text-white/78">{body}</span>
      </span>
      <span className="absolute -right-10 top-1/2 h-px w-9 bg-gradient-to-r from-[#60A5FA] to-transparent" />
      <span className="absolute right-3 top-3 size-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_14px_#60A5FA]" />
    </motion.div>
  )
}

type RightSignalProps = {
  title: string
  body: string
  icon: typeof Globe2
  delay: number
}

function RightSignal({ title, body, icon: Icon, delay }: RightSignalProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -26 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.52 + delay, duration: 0.45, ease: 'easeOut' }}
      className="group relative flex min-h-[4.45rem] items-center gap-3 overflow-hidden rounded-[1.35rem] border border-[#1D4ED8]/36 bg-[#08152E]/74 p-3 shadow-[0_18px_50px_rgba(0,0,0,0.22),0_0_28px_rgba(37,99,235,0.14)] backdrop-blur-xl"
    >
      <span className="absolute inset-0 bg-gradient-to-l from-[#2563EB]/16 to-transparent opacity-70 transition group-hover:opacity-100" />
      <span className="relative grid size-10 shrink-0 place-items-center rounded-2xl bg-[#1455D9] text-[#7DD3FC] shadow-[0_0_22px_rgba(37,99,235,0.34)]">
        <Icon aria-hidden="true" size={24} />
      </span>
      <span className="relative">
        <span className="block text-sm font-bold text-white">{title}</span>
        <span className="mt-1 block text-xs text-white/78">{body}</span>
      </span>
      <span className="absolute -left-10 top-1/2 h-px w-9 bg-gradient-to-l from-[#60A5FA] to-transparent" />
      <span className="absolute left-3 top-3 size-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_14px_#60A5FA]" />
    </motion.div>
  )
}

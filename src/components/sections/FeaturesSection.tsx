import { motion } from 'framer-motion'
import {
  Bell,
  BookOpen,
  Building2,
  Check,
  Clock3,
  Landmark,
  Mail,
  MessageCircle,
  Package,
  QrCode,
  SearchCheck,
  ShoppingCart,
} from 'lucide-react'

import { fadeUp, staggerContainer } from '../../lib/animations'
import { Container } from '../ui/Container'

const features = [
  {
    title: 'Instant Scam Checker',
    body: 'Check URLs, messages, emails and QR codes in seconds and get a clear safety score.',
    icon: SearchCheck,
    accent: 'from-[#3B82F6] to-[#174EE7]',
    preview: 'phone',
    wide: true,
  },
  {
    title: 'QR Code Scanner',
    body: 'Scan any QR code to instantly reveal hidden links and potential threats.',
    icon: QrCode,
    accent: 'from-[#10B981] to-[#047857]',
    preview: 'qr',
  },
  {
    title: 'Scam Alerts',
    body: 'Get real-time scam alerts and warnings about the latest fraud threats.',
    icon: Bell,
    accent: 'from-[#F97316] to-[#C2410C]',
    preview: 'alerts',
  },
  {
    title: 'Scam Library',
    body: 'Learn about common scams with guides, examples and expert tips to stay prepared.',
    icon: BookOpen,
    accent: 'from-[#8B5CF6] to-[#4C1D95]',
    preview: 'library',
  },
  {
    title: 'Check History',
    body: 'View and manage your past checks. Easy to track, filter and review anytime.',
    icon: Clock3,
    accent: 'from-[#3B82F6] to-[#1D4ED8]',
    preview: 'history',
  },
  {
    title: 'Smart Notifications',
    body: 'Stay informed with personalized notifications and important scam updates.',
    icon: Bell,
    accent: 'from-[#F59E0B] to-[#B45309]',
    preview: 'notifications',
  },
]

const libraryItems = [
  { label: 'Banking', icon: Landmark, color: 'text-[#60A5FA]' },
  { label: 'Delivery', icon: Package, color: 'text-[#A78BFA]' },
  { label: 'Shopping', icon: ShoppingCart, color: 'text-[#22C55E]' },
  { label: 'Government', icon: Building2, color: 'text-[#F59E0B]' },
  { label: 'WhatsApp', icon: MessageCircle, color: 'text-[#22C55E]' },
  { label: 'Email', icon: Mail, color: 'text-[#A855F7]' },
]

export function FeaturesSection() {
  return (
    <section id="features" className="bg-[#020612] py-12">
      <Container className="max-w-[116rem]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="rounded-[2rem] border border-[#1D4ED8]/32 bg-[#071126]/72 p-6 shadow-[0_35px_110px_rgba(0,0,0,0.32)] md:p-8"
        >
          <motion.div variants={fadeUp} className="text-center">
            <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
              Features
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-white md:text-[2.55rem]">
              Everything You Need to Stay Safe
            </h2>
            <p className="mt-3 text-base text-white/72 md:text-lg">
              Powerful tools to detect scams, stay informed and protect what
              matters most.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {features.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </motion.div>

          
        </motion.div>
      </Container>
    </section>
  )
}

function FeatureCard({ feature }: { feature: (typeof features)[number] }) {
  return (
    <motion.article
      variants={fadeUp}
      className="relative flex min-h-[23.5rem] flex-col overflow-hidden rounded-2xl border border-[#1D4ED8]/35 bg-[#07152D]/86 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
    >
      <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.18),transparent_45%)]" />
      <div className="relative z-10">
        <span
          className={`grid size-12 place-items-center rounded-xl bg-gradient-to-br ${feature.accent} text-white shadow-[0_0_26px_rgba(37,99,235,0.34)]`}
        >
          <feature.icon aria-hidden="true" size={25} />
        </span>
      </div>

      <div className="relative z-10 mt-5 min-h-[9.25rem]">
        <FeaturePreview type={feature.preview} wide={Boolean(feature.wide)} />
      </div>

      <div className="relative z-10 mt-auto">
        <h3 className="text-lg font-bold leading-6 tracking-[-0.02em] text-white">
          {feature.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/72">{feature.body}</p>
      </div>

      
    </motion.article>
  )
}

function FeaturePreview({ type, wide = false }: { type: string; wide?: boolean }) {
  if (type === 'phone') {
    return (
      <div className="flex min-h-[9.25rem] items-center rounded-2xl border border-white/10 bg-[#081832] p-3">
        <div className="w-full rounded-xl border border-[#2563EB]/25 bg-[#061126] p-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-white">Check Result</p>
              <p className="mt-1 text-[0.68rem] text-white/52">
                https://safe-link.app
              </p>
            </div>
            <span className="rounded-full bg-[#14532D] px-2.5 py-1 text-[0.68rem] font-bold text-[#22C55E]">
              92 Safe
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {['Domain is safe', 'SSL certificate valid', 'No phishing found'].map(
              (item) => (
                <button
                  key={item}
                  className="flex w-full items-center gap-2 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-left text-[0.68rem] text-white/78"
                >
                  <span className="grid size-4 place-items-center rounded-full border border-[#22C55E] text-[#22C55E]">
                    <Check size={8} />
                  </span>
                  {item}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    )
  }

  if (type === 'qr') {
    return (
      <div className="flex min-h-[9.25rem] items-center rounded-2xl border border-white/10 bg-[#081832] p-3">
        <div className="relative grid min-h-[7.4rem] w-full place-items-center overflow-hidden rounded-xl border border-[#10B981]/35 bg-[#061126]">
          <div className="absolute inset-x-5 top-1/2 h-px bg-[#10B981]/55 shadow-[0_0_18px_rgba(16,185,129,0.8)]" />
          <span className="absolute left-4 top-4 size-6 border-l-2 border-t-2 border-[#10B981]" />
          <span className="absolute right-4 top-4 size-6 border-r-2 border-t-2 border-[#10B981]" />
          <span className="absolute bottom-4 left-4 size-6 border-b-2 border-l-2 border-[#10B981]" />
          <span className="absolute bottom-4 right-4 size-6 border-b-2 border-r-2 border-[#10B981]" />
          <QrCode className="relative z-10 text-white" size={wide ? 58 : 56} />
          <div className="absolute bottom-3 flex gap-2">
            <span className="rounded-full bg-[#064E3B] px-2 py-0.5 text-[0.58rem] font-semibold text-[#86EFAC]">
              Link found
            </span>
            <span className="rounded-full bg-[#08245A] px-2 py-0.5 text-[0.58rem] font-semibold text-[#93C5FD]">
              Ready
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'alerts') {
    return (
      <div className="min-h-[9.25rem] space-y-3 rounded-2xl border border-white/10 bg-[#081832] p-4">
        {['Bank Scam Alert', 'Fake Delivery SMS', 'WhatsApp Scam','Email & SMS Scams',].map(
          (item, index) => (
            <div key={item} className="flex items-center gap-2 text-[0.68rem] text-white">
              <span
                className={
                  index === 0
                    ? 'size-3 rounded-full bg-[#EF4444]'
                    : index === 1
                      ? 'size-3 rounded-full bg-[#F59E0B]'
                      : 'size-3 rounded-full bg-[#22C55E]'
                }
              />
              <span className="font-semibold">{item}</span>
              <span className="ml-auto text-white/45">{index + 1}h ago</span>
            </div>
          ),
        )}
      </div>
    )
  }

  if (type === 'library') {
    return (
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#081832] p-3">
        {libraryItems.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white/[0.04] px-2 py-2.5 text-center text-[0.58rem] text-white/78"
            >
              <div className="mx-auto mb-2 grid size-7 place-items-center rounded-md bg-[#1463FF]/18">
                <item.icon aria-hidden="true" className={item.color} size={16} />
              </div>
              {item.label}
            </div>
        ))}
      </div>
    )
  }

  if (type === 'history') {
    return (
      <div className="space-y-2 rounded-2xl border border-white/10 bg-[#081832] p-4">
        {[
          ['amazon.com', 'Safe', '92'],
          ['Bit.ly/claim-prize', 'Dangerous', '18'],
          ['QR Code Scan', 'Safe', '85'],
        ].map(([name, status, score]) => (
          <div key={name} className="flex items-center justify-between text-[0.68rem]">
            <span>
              <span className="block text-white">{name}</span>
              <span
                className={
                  status === 'Safe' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                }
              >
                {status}
              </span>
            </span>
            <span
              className={
                status === 'Safe'
                  ? 'grid size-6 place-items-center rounded-full border border-[#22C55E] text-[#22C55E]'
                  : 'grid size-6 place-items-center rounded-full border border-[#EF4444] text-[#EF4444]'
              }
            >
              {score}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-[#081832] p-4">
      {[
        ['Scam Alert', 'Banking scam detected'],
        ['Price Drop Scam', 'Avoid fake shopping links'],
        ['Government Scam', 'New HMRC scam alert'],
      ].map(([title, body]) => (
        <div key={title} className="flex items-center gap-2 text-[0.68rem]">
          <Bell size={14} className="text-[#F59E0B]" />
          <span>
            <span className="block font-semibold text-white">{title}</span>
            <span className="text-white/56">{body}</span>
          </span>
          <span className="ml-auto size-2 rounded-full bg-[#1463FF]" />
        </div>
      ))}
    </div>
  )
}

import {
  ArrowRight,
  Facebook,
  Heart,
  Instagram,
  Twitter,
  Youtube,
} from 'lucide-react'

import logo from '../../assets/logo1.png'
import { handleInternalNavigation } from '../../lib/navigation'
import { Container } from '../ui/Container'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Scam Library', href: '#library' },
      { label: 'Safety Score', href: '#safety-score' },
      { label: 'Download App', href: '#download' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Technology', href: '#technology' },
      { label: 'Trust Center', href: '#trusted' },
      { label: 'Updates', href: '#download' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '#faq' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Report a Scam', href: 'mailto:support@safegoer.com?subject=Report%20a%20Scam' },
      { label: 'Contact Support', href: 'mailto:support@safegoer.com?subject=SafeGoer%20Support%20Request' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      { label: 'Delete Data', href: '/delete-data' },
      { label: 'Refund Policy', href: '/terms-and-conditions' },
    ],
  },
]

const socialLinks = [
  { label: 'Facebook', href: '#footer', icon: Facebook },
  { label: 'Twitter', href: '#footer', icon: Twitter },
  { label: 'Instagram', href: '#footer', icon: Instagram },
  { label: 'Youtube', href: '#footer', icon: Youtube },
]

export function Footer() {
  return (
    <footer id="footer" className="bg-[#020612] pb-6">
      <Container className="max-w-[116rem]">
        <div className="relative overflow-hidden rounded-b-[2rem] border border-t-0 border-[#1D4ED8]/28 bg-[#071126]/92 px-6 py-9 shadow-[0_-24px_80px_rgba(37,99,235,0.08)] md:px-9">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(37,99,235,0.2),transparent_32%),radial-gradient(circle_at_92%_18%,rgba(34,197,94,0.09),transparent_28%)]" />

          <div className="relative grid gap-6 xl:grid-cols-[1.15fr_3fr]">
            <div className="rounded-3xl border border-[#2563EB]/20 bg-[#07152D]/64 p-5 md:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl border border-[#FACC15]/34 bg-black/70 p-1 shadow-[0_0_32px_rgba(250,204,21,0.22)]">
                  <img src={logo} alt="SafeGoer" className="size-full object-contain" />
                </span>
                <span className="text-3xl font-bold tracking-[-0.04em]">
                  Safe<span className="text-[#FACC15]">Goer</span>
                </span>
              </div>
              <p className="mt-5 text-lg font-bold text-white">
                Check before you trust.
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-white/64">
                Detect scams, stay informed and protect what matters most.
              </p>
              <div className="mt-5 flex gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(event) =>
                      handleInternalNavigation(event, item.href)
                    }
                    aria-label={item.label}
                    className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white/78 transition hover:border-[#FACC15]/60 hover:bg-[#FACC15] hover:text-black"
                  >
                    <item.icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {columns.map((column) => (
                <div
                  key={column.title}
                  className="rounded-3xl border border-white/8 bg-[#08152D]/48 p-5 md:p-6"
                >
                  <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-white">
                    {column.title}
                  </h3>
                  <div className="mt-4 grid gap-3">
                    {column.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={(event) =>
                          handleInternalNavigation(event, link.href)
                        }
                        className="group inline-flex items-center justify-between gap-3 text-sm text-white/62 transition hover:text-white"
                      >
                        {link.label}
                        <ArrowRight
                          size={14}
                          className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 text-sm text-white/56 md:flex-row md:items-center md:justify-between">
            <p>© 2024 SafeGoer. All rights reserved.</p>
            <p className="inline-flex items-center gap-2">
              Made with <Heart size={15} className="text-[#EF4444]" fill="currentColor" />
              to keep you safe.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}

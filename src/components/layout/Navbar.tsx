import { useState } from 'react'

import { Download, Menu, ShieldCheck, X } from 'lucide-react'

import { navItems } from '../../data/siteContent'
import { handleInternalNavigation } from '../../lib/navigation'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <Container className="max-w-[116rem]">
        <div className="relative flex h-16 items-center justify-between overflow-hidden rounded-2xl border border-[#2563EB]/24 bg-[#020612]/72 px-3 shadow-[0_18px_60px_rgba(0,0,0,0.28),0_0_40px_rgba(37,99,235,0.1)] backdrop-blur-xl md:h-[4.6rem] md:px-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_0%,rgba(37,99,235,0.22),transparent_32%),radial-gradient(circle_at_88%_0%,rgba(34,197,94,0.08),transparent_26%)]" />
          <a
            href="/#hero"
            onClick={(event) => handleInternalNavigation(event, '/#hero')}
            className="relative flex items-center gap-3 md:gap-4"
          >
            <span className="relative flex size-11 items-center justify-center rounded-[1rem] border border-[#60A5FA]/50 bg-gradient-to-br from-[#3B82F6] to-[#0B3AAE] text-white shadow-[0_0_32px_rgba(37,99,235,0.46)] md:size-12">
              <span className="absolute inset-1 rounded-[0.8rem] border border-white/20" />
              <ShieldCheck aria-hidden="true" size={27} strokeWidth={3} />
            </span>
            <span className="text-2xl font-bold tracking-[-0.04em] md:text-3xl">
              Safe<span className="text-[#2F7CFF]">Goer</span>
            </span>
          </a>

        <nav className="relative hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.035] p-1 text-sm font-semibold text-white/74 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleInternalNavigation(event, item.href)}
              className="rounded-full px-4 py-2.5 transition hover:bg-[#2563EB]/18 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="relative flex items-center gap-2">
          <Button
            href="/#download"
            onClick={(event) => handleInternalNavigation(event, '/#download')}
            className="hidden min-h-11 gap-3 rounded-xl px-5 text-sm shadow-[0_0_45px_rgba(37,99,235,0.42)] md:inline-flex"
          >
            Download App
            <Download aria-hidden="true" size={18} />
          </Button>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        </div>

        {isOpen ? (
          <div className="mt-2 rounded-2xl border border-[#2563EB]/24 bg-[#020612]/92 p-3 shadow-[0_18px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl lg:hidden">
            <div className="grid gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    handleInternalNavigation(event, item.href)
                    setIsOpen(false)
                  }}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-white/74 transition hover:bg-[#2563EB]/18 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/#download"
                onClick={(event) => {
                  handleInternalNavigation(event, '/#download')
                  setIsOpen(false)
                }}
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-3 rounded-xl bg-[#1463FF] px-5 text-sm font-bold text-white"
              >
                Download App
                <Download size={18} />
              </a>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  )
}

import { useEffect, useState } from 'react'

import { Download, Menu, X } from 'lucide-react'

import logo from '../../assets/logo1.png'
import { navItems } from '../../data/siteContent'
import { handleInternalNavigation } from '../../lib/navigation'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const closeDesktopMenu = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
      }
    }

    window.addEventListener('resize', closeDesktopMenu)

    return () => window.removeEventListener('resize', closeDesktopMenu)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-3 sm:pt-3">
      <Container className="max-w-[116rem] px-3 sm:px-5 lg:px-8">
        <div className="relative flex h-14 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#2563EB]/24 bg-[#020612]/78 px-2.5 shadow-[0_18px_60px_rgba(0,0,0,0.28),0_0_40px_rgba(37,99,235,0.1)] backdrop-blur-xl sm:h-16 sm:px-3 md:h-[4.6rem] md:px-5 lg:grid lg:grid-cols-[auto_1fr_9.75rem] xl:grid-cols-[auto_1fr_12.25rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_0%,rgba(37,99,235,0.22),transparent_32%),radial-gradient(circle_at_88%_0%,rgba(34,197,94,0.08),transparent_26%)]" />
          <a
            href="/#hero"
            onClick={(event) => handleInternalNavigation(event, '/#hero')}
            className="relative flex min-w-0 shrink items-center gap-2 sm:gap-3 md:gap-4"
          >
            <span className="relative flex size-10 shrink-0 items-center justify-center rounded-[0.9rem] border border-[#FACC15]/38 bg-black/70 p-1 shadow-[0_0_32px_rgba(250,204,21,0.24)] sm:size-11 md:size-12 md:rounded-[1rem]">
              <img
                src={logo}
                alt="SafeGoer"
                className="size-full object-contain"
              />
            </span>
            <span className="truncate text-[1.45rem] font-bold tracking-[-0.04em] sm:text-2xl md:text-3xl">
              Safe<span className="text-[#FACC15]">Goer</span>
            </span>
          </a>

          <nav className="relative hidden justify-self-center items-center gap-0.5 rounded-full border border-white/8 bg-white/[0.035] p-1 text-xs font-semibold text-white/74 lg:flex xl:gap-1 xl:text-sm">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleInternalNavigation(event, item.href)}
                className="whitespace-nowrap rounded-full px-2.5 py-2.5 transition hover:bg-[#2563EB]/18 hover:text-white xl:px-3.5 2xl:px-4"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="relative hidden shrink-0 items-center justify-end lg:flex">
            <div className="hidden xl:block">
              <Button
                href="/#download"
                onClick={(event) => handleInternalNavigation(event, '/#download')}
                className="h-12 min-h-12 w-[11.25rem] gap-2.5 rounded-2xl px-4 text-sm font-extrabold leading-none tracking-[-0.01em] shadow-[0_0_34px_rgba(250,204,21,0.28)]"
              >
                <span className="whitespace-nowrap">Download App</span>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-black/14 text-black">
                  <Download aria-hidden="true" size={16} strokeWidth={2.4} />
                </span>
              </Button>
            </div>
          </div>

          <div className="relative flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
              className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-[#FACC15]/40 hover:bg-[#FACC15]/10 sm:size-11"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <div className="mt-2 overflow-hidden rounded-2xl border border-[#2563EB]/24 bg-[#020612]/94 p-3 shadow-[0_18px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl lg:hidden">
            <div className="mb-2 flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/44">
                Menu
              </span>
              <span className="size-2 rounded-full bg-[#FACC15] shadow-[0_0_16px_rgba(250,204,21,0.65)]" />
            </div>
            <div className="grid gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    handleInternalNavigation(event, item.href)
                    setIsOpen(false)
                  }}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-white/74 transition hover:bg-[#FACC15]/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  )
}

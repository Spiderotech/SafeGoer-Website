import { useEffect, useState } from 'react'

import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { InfoPage, type PageKind } from './components/pages/InfoPage'
import {
  WebViewLegalPage,
  type LegalPageKind,
} from './components/pages/WebViewLegalPage'
import { BlueprintSection } from './components/sections/BlueprintSection'
import { DownloadSection } from './components/sections/DownloadSection'
import { FAQSection } from './components/sections/FAQSection'
import { FeaturesSection } from './components/sections/FeaturesSection'
import { HeroSection } from './components/sections/HeroSection'
import { HowItWorksSection } from './components/sections/HowItWorksSection'
import { ProblemSection } from './components/sections/ProblemSection'
import { SafetyScoreSection } from './components/sections/SafetyScoreSection'
import { ScamCategoriesSection } from './components/sections/ScamCategoriesSection'
import { TechnologyEngineSection } from './components/sections/TechnologyEngineSection'
import { sectionBlueprints } from './data/siteContent'
import { scrollToSection } from './lib/navigation'
import { updateSeo, type SeoConfig } from './lib/seo'

const pagePathMap: Record<string, PageKind> = {
  '/privacy-policy': 'privacy',
  '/terms-and-conditions': 'terms',
  '/delete-data': 'deleteData',
  '/blog': 'blog',
}

const webViewPagePathMap: Record<string, LegalPageKind> = {
  '/webview/privacy-policy': 'privacy',
  '/webview/terms-and-conditions': 'terms',
}

const seoByPage: Record<PageKind, SeoConfig> = {
  privacy: {
    title: 'Privacy Policy | SafeGoer',
    description:
      'Read how SafeGoer handles privacy, scam check content, analytics, data security, and support requests.',
    path: '/privacy-policy',
  },
  terms: {
    title: 'Terms & Conditions | SafeGoer',
    description:
      'Review the terms for using SafeGoer scam detection, risk scoring, recommendations, and website features.',
    path: '/terms-and-conditions',
  },
  deleteData: {
    title: 'Data Deletion Request | SafeGoer',
    description:
      'Request deletion of data associated with SafeGoer, including eligible notification tokens and support request information.',
    path: '/delete-data',
  },
  blog: {
    title: 'SafeGoer Blog | Scam Safety Guides and Updates',
    description:
      'Browse SafeGoer scam awareness guides covering phishing, banking, shopping, delivery, QR, crypto, and online safety.',
    path: '/blog',
    type: 'article',
  },
}

const seoByWebViewPage: Record<LegalPageKind, SeoConfig> = {
  privacy: {
    title: 'Privacy Policy | SafeGoer WebView',
    description:
      'Plain mobile webview privacy policy for the SafeGoer app.',
    path: '/webview/privacy-policy',
    robots: 'noindex, follow',
  },
  terms: {
    title: 'Terms & Conditions | SafeGoer WebView',
    description:
      'Plain mobile webview terms and conditions for the SafeGoer app.',
    path: '/webview/terms-and-conditions',
    robots: 'noindex, follow',
  },
}

const homeSeo: SeoConfig = {
  title: 'SafeGoer | Check Before You Trust',
  description:
    'SafeGoer helps detect scam links, suspicious messages, emails, and QR codes before they steal your money or personal information.',
  path: '/',
}

function App() {
  const [page, setPage] = useState<PageKind | null>(
    () => pagePathMap[window.location.pathname] ?? null,
  )
  const [webViewPage, setWebViewPage] = useState<LegalPageKind | null>(
    () => webViewPagePathMap[window.location.pathname] ?? null,
  )

  useEffect(() => {
    const handleNavigation = () => {
      const nextPage = pagePathMap[window.location.pathname] ?? null
      const nextWebViewPage =
        webViewPagePathMap[window.location.pathname] ?? null

      setPage(nextPage)
      setWebViewPage(nextWebViewPage)

      if (nextWebViewPage) {
        updateSeo(seoByWebViewPage[nextWebViewPage])
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      if (nextPage) {
        updateSeo(seoByPage[nextPage])
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      updateSeo(homeSeo)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const initialPage = pagePathMap[window.location.pathname] ?? null
    const initialWebViewPage =
      webViewPagePathMap[window.location.pathname] ?? null

    if (window.location.hash) {
      const initialHash = window.location.hash.slice(1)
      window.history.replaceState({}, '', window.location.pathname || '/')

      if (!initialPage && !initialWebViewPage) {
        setPage(null)
        setWebViewPage(null)
        updateSeo(homeSeo)
        window.setTimeout(() => scrollToSection(initialHash), 0)
      } else {
        handleNavigation()
      }
    } else {
      handleNavigation()
    }

    window.addEventListener('popstate', handleNavigation)
    window.addEventListener('safegoer:navigate', handleNavigation)

    return () => {
      window.removeEventListener('popstate', handleNavigation)
      window.removeEventListener('safegoer:navigate', handleNavigation)
    }
  }, [])

  if (webViewPage) {
    return <WebViewLegalPage kind={webViewPage} />
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <Navbar />
      {page ? (
        <InfoPage kind={page} />
      ) : (
        <main>
          <HeroSection />

          <ProblemSection />
          <HowItWorksSection />
          <FeaturesSection />
          <TechnologyEngineSection />
          <SafetyScoreSection />
          <ScamCategoriesSection />
          {sectionBlueprints
            .filter(
              (section) =>
                section.id !== 'features' &&
                section.id !== 'technology' &&
                section.id !== 'library' &&
                section.id !== 'faq' &&
                section.id !== 'download',
            )
            .map((section) => (
              <BlueprintSection key={section.id} section={section} />
            ))}
          <FAQSection />
          <DownloadSection />
        </main>
      )}
      <Footer />
    </div>
  )
}

export default App

import { useEffect, useState } from 'react'

import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { InfoPage, type PageKind } from './components/pages/InfoPage'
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

const pagePathMap: Record<string, PageKind> = {
  '/privacy-policy': 'privacy',
  '/terms-and-conditions': 'terms',
  '/blog': 'blog',
}

function App() {
  const [page, setPage] = useState<PageKind | null>(
    () => pagePathMap[window.location.pathname] ?? null,
  )

  useEffect(() => {
    const handleNavigation = () => {
      const nextPage = pagePathMap[window.location.pathname] ?? null

      setPage(nextPage)

      if (!nextPage && window.location.hash) {
        window.setTimeout(() => {
          document
            .querySelector(window.location.hash)
            ?.scrollIntoView({ behavior: 'smooth' })
        }, 0)
        return
      }

      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('popstate', handleNavigation)
    window.addEventListener('safegoer:navigate', handleNavigation)

    return () => {
      window.removeEventListener('popstate', handleNavigation)
      window.removeEventListener('safegoer:navigate', handleNavigation)
    }
  }, [])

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

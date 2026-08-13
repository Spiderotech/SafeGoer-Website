type LegalPageKind = 'privacy' | 'terms'

const legalPages: Record<
  LegalPageKind,
  {
    title: string
    updated: string
    intro: string
    sections: Array<{ title: string; body: string }>
  }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'July 2026',
    intro:
      'This Privacy Policy explains how SafeGoer handles information when you use our website, mobile app, or scam-checking features.',
    sections: [
      {
        title: 'Information We May Collect',
        body: 'SafeGoer may collect basic usage information such as device type, browser type, app interactions, approximate location, and pages viewed. If you submit a link, message, email text, or QR code for analysis, that content may be processed to provide a safety result.',
      },
      {
        title: 'How We Use Information',
        body: 'We use information to provide scam detection, generate risk scores, improve app performance, understand scam patterns, prevent misuse, and respond to support requests.',
      },
      {
        title: 'Scam Check Content',
        body: 'Submitted content may be analyzed for URL reputation, SSL status, redirect behavior, phishing indicators, suspicious wording, and other safety signals. We aim to avoid storing personal scan content longer than necessary.',
      },
      {
        title: 'Sharing of Information',
        body: 'SafeGoer does not sell personal information. Information may be shared only with trusted service providers, security tools, or legal authorities when required to operate the service, protect users, or comply with law.',
      },
      {
        title: 'Cookies and Analytics',
        body: 'We may use cookies or similar technologies to remember preferences, measure traffic, improve the user experience, and understand how SafeGoer is used.',
      },
      {
        title: 'Data Security',
        body: 'We use reasonable safeguards to protect information. No online service can guarantee complete security, so avoid submitting unnecessary sensitive information.',
      },
      {
        title: 'Contact Us',
        body: 'For privacy questions, contact SafeGoer support at support@safegoer.com.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'July 2026',
    intro:
      'These Terms & Conditions describe the basic rules for using SafeGoer, including the website, mobile app, and scam-safety features.',
    sections: [
      {
        title: 'Acceptance of Terms',
        body: 'By accessing or using SafeGoer, you agree to these Terms & Conditions. If you do not agree, please do not use the website, app, or related services.',
      },
      {
        title: 'Purpose of SafeGoer',
        body: 'SafeGoer helps users check suspicious links, messages, emails, QR codes, and scam patterns. The service provides safety guidance and educational information.',
      },
      {
        title: 'No Guarantee',
        body: 'Risk scores and recommendations are based on available signals and may not detect every scam or threat. You should still verify information independently before sharing personal information, making payments, or opening unknown links.',
      },
      {
        title: 'Acceptable Use',
        body: 'You agree not to misuse SafeGoer, disrupt the service, upload harmful content, reverse engineer security features, or use the service to create, test, distribute, or improve scams.',
      },
      {
        title: 'User Responsibility',
        body: 'You are responsible for the content you submit and the decisions you make based on SafeGoer results. SafeGoer is a support tool, not a replacement for personal judgment or professional advice.',
      },
      {
        title: 'Changes to the Service',
        body: 'SafeGoer may update, modify, pause, or discontinue parts of the service at any time to improve performance, security, or user experience.',
      },
      {
        title: 'Contact Us',
        body: 'For questions about these terms, contact support@safegoer.com.',
      },
    ],
  },
}

type WebViewLegalPageProps = {
  kind: LegalPageKind
}

export function WebViewLegalPage({ kind }: WebViewLegalPageProps) {
  const page = legalPages[kind]

  return (
    <main className="min-h-screen bg-white px-5 py-7 text-[#111827]">
      <article className="mx-auto max-w-3xl">
        <header className="border-b border-[#E5E7EB] pb-5">
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#050505]">
            {page.title}
          </h1>
          <p className="mt-2 text-sm text-[#6B7280]">
            Last updated: {page.updated}
          </p>
          <p className="mt-4 text-base leading-7 text-[#374151]">
            {page.intro}
          </p>
        </header>

        <div className="divide-y divide-[#E5E7EB]">
          {page.sections.map((section, index) => (
            <section key={section.title} className="py-5">
              <h2 className="text-lg font-bold text-[#111827]">
                {index + 1}. {section.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#4B5563]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}

export type { LegalPageKind }

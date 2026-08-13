import type { LucideIcon } from 'lucide-react'

import { ArrowLeft, BookOpen, CalendarDays, Clock, DatabaseZap, FileCheck, ShieldCheck, Tag } from 'lucide-react'

import blogPosts from '../../data/safegoer_100_blog_dataset.json'
import { handleInternalNavigation } from '../../lib/navigation'
import { Container } from '../ui/Container'

type PageKind = 'privacy' | 'terms' | 'deleteData' | 'blog'

const pages: Record<
  PageKind,
  {
    eyebrow: string
    title: string
    body: string
    icon: LucideIcon
    sections: Array<{ title: string; body: string }>
  }
> = {
  privacy: {
    eyebrow: 'Privacy Policy',
    title: 'Privacy Policy',
    body: 'This Privacy Policy explains how SafeGoer handles information when users browse the website or use scam-checking features.',
    icon: ShieldCheck,
    sections: [
      {
        title: '1. Information We May Collect',
        body: 'SafeGoer may collect basic usage information such as pages visited, device type, browser type, approximate location, and interactions with website features. If you submit a link, message, email text, or QR code for analysis, that content may be processed to provide a safety result.',
      },
      {
        title: '2. How We Use Information',
        body: 'We use information to provide scam detection, generate risk scores, improve website performance, understand common scam patterns, prevent abuse, and respond to support requests.',
      },
      {
        title: '3. Scam Check Content',
        body: 'Submitted content may be analyzed for URL reputation, SSL status, redirect behavior, phishing indicators, suspicious wording, and other safety signals. SafeGoer should avoid storing personal content longer than necessary for safety analysis and service improvement.',
      },
      {
        title: '4. Sharing of Information',
        body: 'SafeGoer does not sell personal information. Information may be shared only with trusted service providers, security tools, or legal authorities when required to operate the service, protect users, or comply with applicable law.',
      },
      {
        title: '5. Cookies and Analytics',
        body: 'The website may use cookies or similar technologies to remember preferences, measure traffic, improve user experience, and understand how visitors use SafeGoer.',
      },
      {
        title: '6. Data Security',
        body: 'We aim to use reasonable technical and organizational safeguards to protect information. No online service can guarantee complete security, so users should avoid submitting unnecessary sensitive data.',
      },
      {
        title: '7. Contact',
        body: 'For privacy questions, contact SafeGoer support at support@safegoer.com.',
      },
    ],
  },
  terms: {
    eyebrow: 'Terms & Conditions',
    title: 'Terms & Conditions',
    body: 'These Terms & Conditions describe the basic rules for using the SafeGoer website and scam-safety features.',
    icon: FileCheck,
    sections: [
      {
        title: '1. Acceptance of Terms',
        body: 'By accessing or using SafeGoer, you agree to these Terms & Conditions. If you do not agree, please do not use the website or related services.',
      },
      {
        title: '2. Purpose of SafeGoer',
        body: 'SafeGoer helps users check suspicious links, messages, emails, QR codes, and scam patterns. The service is designed to provide safety guidance and educational information.',
      },
      {
        title: '3. No Guarantee',
        body: 'Risk scores and recommendations are based on available signals and may not detect every scam or threat. Users should still verify information independently and use caution before sharing personal information, making payments, or opening unknown links.',
      },
      {
        title: '4. Acceptable Use',
        body: 'You agree not to misuse SafeGoer, attempt to disrupt the service, upload harmful content, reverse engineer security features, or use the service to create, test, distribute, or improve scams.',
      },
      {
        title: '5. User Responsibility',
        body: 'You are responsible for the content you submit and the decisions you make based on SafeGoer results. SafeGoer is a support tool, not a replacement for personal judgment or professional advice.',
      },
      {
        title: '6. Changes to the Service',
        body: 'SafeGoer may update, modify, pause, or discontinue parts of the website or service at any time to improve performance, security, or user experience.',
      },
      {
        title: '7. Contact',
        body: 'For questions about these terms, contact support@safegoer.com.',
      },
    ],
  },
  deleteData: {
    eyebrow: 'Data Deletion',
    title: 'SafeGoer Data Deletion Request',
    body: 'Users can request deletion of data associated with SafeGoer by contacting our support team.',
    icon: DatabaseZap,
    sections: [
      {
        title: '1. How to Request Deletion',
        body: 'To request deletion of data associated with SafeGoer, contact us at support@safegoer.com.',
      },
      {
        title: '2. Information to Include',
        body: 'Please include your device details or any information needed to identify your request, so we can locate the eligible data connected to it.',
      },
      {
        title: '3. Deletion Timeline',
        body: 'We will delete eligible data such as notification tokens and support request information within 30 days.',
      },
      {
        title: '4. Limited Retention',
        body: 'Some information may be retained when required for security, fraud prevention, or legal reasons.',
      },
    ],
  },
  blog: {
    eyebrow: 'SafeGoer Blog',
    title: 'Scam safety notes, patterns, and updates.',
    body: 'A prepared blog hub for scam education, product updates, and practical guides users can understand quickly.',
    icon: BookOpen,
    sections: [
      {
        title: 'How to Spot Fake Delivery Messages',
        body: 'Look for shortened links, pressure language, missing order context, and payment requests outside the official delivery app.',
      },
      {
        title: 'Why QR Code Scams Are Growing',
        body: 'QR codes hide the destination until scanned. Always verify the resulting domain before entering personal details or payment information.',
      },
      {
        title: 'What a Safety Score Means',
        body: 'A score combines domain trust, SSL status, redirects, threat lists, and content signals into one easier risk level.',
      },
      {
        title: 'Product Update: Safer Checks',
        body: 'Dummy blog content can be replaced with release notes, app updates, scam alerts, and practical safety education.',
      },
    ],
  },
}

type InfoPageProps = {
  kind: PageKind
}

type BlogPost = {
  id: number
  slug: string
  title: string
  excerpt: string
  category: string
  riskLevel: 'Low' | 'Medium' | 'High'
  readTime: string
  author: string
  publishDate: string
  featured: boolean
  tags: string[]
  content: string
}

const posts = blogPosts as BlogPost[]

const riskStyles: Record<BlogPost['riskLevel'], string> = {
  Low: 'border-[#22C55E]/28 bg-[#22C55E]/10 text-[#4ADE80]',
  Medium: 'border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#FBBF24]',
  High: 'border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171]',
}

export function InfoPage({ kind }: InfoPageProps) {
  const page = pages[kind]

  return (
    <main className="min-h-screen bg-[#020612] pb-10 pt-28 text-white">
      <Container className="max-w-[86rem]">
        <a
          href="/"
          onClick={(event) => handleInternalNavigation(event, '/')}
          className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#07152D]/70 px-4 py-2 text-sm font-semibold text-[#93C5FD] transition hover:border-[#60A5FA]/60 hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Home
        </a>

        {kind === 'blog' ? (
          <BlogIndex />
        ) : (
          <DocumentPage page={page} />
        )}
      </Container>
    </main>
  )
}

function DocumentPage({
  page,
}: {
  page:
    | (typeof pages)['privacy']
    | (typeof pages)['terms']
    | (typeof pages)['deleteData']
}) {
  const Icon = page.icon

  return (
    <section className="relative mt-7 overflow-hidden rounded-[2rem] border border-[#1D4ED8]/34 bg-[#071126]/90 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.28)] md:p-9">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(250,204,21,0.12),transparent_28%),radial-gradient(circle_at_92%_15%,rgba(37,99,235,0.16),transparent_30%)]" />
      <div className="relative mx-auto max-w-4xl">
        <div className="flex items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#FACC15]/12 text-[#FACC15]">
            <Icon size={30} />
          </span>
          <div>
            <span className="inline-flex rounded-full border border-[#FACC15]/35 bg-[#FACC15]/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.08em] text-[#FACC15]">
              {page.eyebrow}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.055em] text-white md:text-5xl">
              {page.title}
            </h1>
            <p className="mt-4 text-base leading-7 text-white/68">
              {page.body}
            </p>
            <p className="mt-3 text-sm text-white/45">Last updated: July 2026</p>
          </div>
        </div>

        <div className="mt-8 divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#020A1C]/38">
          {page.sections.map((section) => (
            <article key={section.title} className="p-5 md:p-6">
              <h2 className="text-xl font-bold text-white">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/66">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BlogIndex() {
  return (
    <section className="mt-7">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#1D4ED8]/34 bg-[#071126]/88 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.24)] md:p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(37,99,235,0.22),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(34,197,94,0.08),transparent_28%)]" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
            SafeGoer Blog
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-[-0.045em] text-white md:text-5xl">
            100 scam safety posts
          </h1>
        </div>
        <p className="max-w-xl text-sm leading-6 text-white/58">
          Browse phishing, banking, shopping, delivery, QR, and social scam
          guides loaded from your dataset.
        </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  )
}

function BlogCard({
  post,
  featured = false,
  className = '',
}: {
  post: BlogPost
  featured?: boolean
  className?: string
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[1.6rem] border border-[#2563EB]/20 bg-[#07152D]/82 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#60A5FA]/42 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(37,99,235,0.22),transparent_32%),radial-gradient(circle_at_90%_20%,rgba(34,197,94,0.08),transparent_28%)] opacity-80" />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="grid size-14 place-items-center rounded-2xl border border-[#FACC15]/26 bg-[#FACC15]/12 text-xl font-extrabold text-[#FACC15]">
            {post.category.charAt(0)}
          </div>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold ${riskStyles[post.riskLevel]}`}
          >
            {post.riskLevel} Risk
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 text-xs text-white/56">
          <span className="inline-flex items-center gap-1.5">
            <Tag size={14} />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} />
            {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={14} />
            {post.publishDate}
          </span>
        </div>

        <h3
          className={`mt-4 font-bold leading-tight tracking-[-0.03em] text-white ${
            featured ? 'text-3xl' : 'text-xl'
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/64">{post.excerpt}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.slice(0, featured ? 4 : 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/58"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 border-t border-white/10 pt-4 text-xs font-semibold text-white/52">
          By {post.author}
        </div>
      </div>
    </article>
  )
}

export type { PageKind }

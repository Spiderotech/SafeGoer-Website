import type { LucideIcon } from 'lucide-react'

import { ArrowLeft, BookOpen, CalendarDays, Clock, FileCheck, ShieldCheck, Tag } from 'lucide-react'

import blogPosts from '../../data/safegoer_100_blog_dataset.json'
import { handleInternalNavigation } from '../../lib/navigation'
import { Container } from '../ui/Container'

type PageKind = 'privacy' | 'terms' | 'blog'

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
    title: 'Your safety data should stay yours.',
    body: 'SafeGoer is designed around privacy-first scam checking, clear safety guidance, and minimal data exposure.',
    icon: ShieldCheck,
    sections: [
      {
        title: 'What We Check',
        body: 'SafeGoer may analyze links, messages, emails, QR content, domain signals, redirect behavior, and certificate status to provide a safety score.',
      },
      {
        title: 'How We Treat Data',
        body: 'The product experience is designed to avoid unnecessary storage of personal scan content. Any future analytics should be aggregated and used only to improve protection quality.',
      },
      {
        title: 'Your Control',
        body: 'Users should be able to review safety results, understand why a score was shown, and contact support for privacy questions.',
      },
      {
        title: 'Dummy Launch Note',
        body: 'This page currently uses placeholder policy content. Replace it with final legal copy before publishing the production website.',
      },
    ],
  },
  terms: {
    eyebrow: 'Terms & Conditions',
    title: 'Simple rules for safer scam checking.',
    body: 'These starter terms explain how SafeGoer should be used as a safety companion, not a guarantee against every threat.',
    icon: FileCheck,
    sections: [
      {
        title: 'Acceptable Use',
        body: 'Use SafeGoer to check suspicious content, learn about scams, and make safer decisions. Do not use the service to test, distribute, or improve harmful content.',
      },
      {
        title: 'Risk Scores',
        body: 'Safety scores are guidance based on available signals. No scanner can detect every threat, so users should still use caution with sensitive information and payments.',
      },
      {
        title: 'Support',
        body: 'For account, safety, or policy questions, contact support@safegoer.com. Final legal terms can be expanded before launch.',
      },
      {
        title: 'Dummy Launch Note',
        body: 'These terms are sample content for design and navigation setup. Final terms should be reviewed before launch.',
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
  const Icon = page.icon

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
          <section className="relative mt-7 overflow-hidden rounded-[2rem] border border-[#1D4ED8]/34 bg-[#071126]/90 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.28)] md:p-9">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(37,99,235,0.26),transparent_34%),radial-gradient(circle_at_88%_20%,rgba(34,197,94,0.1),transparent_28%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <span className="inline-flex rounded-full border border-[#2563EB]/45 bg-[#08245A]/70 px-5 py-1.5 text-sm font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
                  {page.eyebrow}
                </span>
                <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-tight tracking-[-0.055em] md:text-6xl">
                  {page.title}
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/68">
                  {page.body}
                </p>
              </div>

              <div className="rounded-[1.7rem] border border-[#2563EB]/22 bg-[#08152D]/74 p-5">
                <div className="grid size-16 place-items-center rounded-2xl bg-[#1463FF]/18 text-[#60A5FA]">
                  <Icon size={34} />
                </div>
                <div className="mt-6 grid gap-4">
                  {page.sections.map((section) => (
                    <article
                      key={section.title}
                      className="rounded-2xl border border-white/10 bg-[#020A1C]/44 p-4"
                    >
                      <h2 className="text-lg font-bold text-white">
                        {section.title}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-white/64">
                        {section.body}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </Container>
    </main>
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
          <div className="grid size-14 place-items-center rounded-2xl border border-[#2563EB]/24 bg-[#1463FF]/14 text-xl font-extrabold text-[#60A5FA]">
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

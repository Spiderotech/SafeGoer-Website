export type SeoConfig = {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  robots?: string
}

const siteName = 'SafeGoer'
const fallbackImage = '/safegoer-logo.png'

function absoluteUrl(path: string) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${window.location.origin}${cleanPath}`
}

function upsertMeta(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    const nameMatch = selector.match(/\[name="([^"]+)"\]/)
    const propertyMatch = selector.match(/\[property="([^"]+)"\]/)

    if (nameMatch) {
      element.setAttribute('name', nameMatch[1])
    }

    if (propertyMatch) {
      element.setAttribute('property', propertyMatch[1])
    }

    document.head.appendChild(element)
  }

  element.setAttribute(attribute, value)
}

function upsertCanonical(url: string) {
  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )

  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }

  canonical.setAttribute('href', url)
}

function upsertStructuredData(config: SeoConfig) {
  const id = 'safegoer-structured-data'
  let script = document.getElementById(id) as HTMLScriptElement | null

  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }

  const isArticle = config.type === 'article'
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': isArticle ? 'Blog' : 'WebSite',
    name: isArticle ? config.title : siteName,
    headline: config.title,
    description: config.description,
    url: absoluteUrl(config.path),
    image: absoluteUrl(fallbackImage),
    publisher: {
      '@type': 'Organization',
      name: siteName,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(fallbackImage),
      },
    },
  })
}

export function updateSeo(config: SeoConfig) {
  const canonicalUrl = absoluteUrl(config.path)

  document.title = config.title
  upsertCanonical(canonicalUrl)
  upsertMeta('meta[name="description"]', 'content', config.description)
  upsertMeta('meta[name="robots"]', 'content', config.robots ?? 'index, follow')
  upsertMeta('meta[property="og:site_name"]', 'content', siteName)
  upsertMeta('meta[property="og:type"]', 'content', config.type ?? 'website')
  upsertMeta('meta[property="og:title"]', 'content', config.title)
  upsertMeta(
    'meta[property="og:description"]',
    'content',
    config.description,
  )
  upsertMeta('meta[property="og:url"]', 'content', canonicalUrl)
  upsertMeta('meta[property="og:image"]', 'content', absoluteUrl(fallbackImage))
  upsertMeta('meta[name="twitter:card"]', 'content', 'summary_large_image')
  upsertMeta('meta[name="twitter:title"]', 'content', config.title)
  upsertMeta(
    'meta[name="twitter:description"]',
    'content',
    config.description,
  )
  upsertMeta('meta[name="twitter:image"]', 'content', absoluteUrl(fallbackImage))
  upsertStructuredData(config)
}

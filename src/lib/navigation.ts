import type { MouseEvent } from 'react'

function getHashTarget(path: string) {
  if (path.startsWith('#')) {
    return path.slice(1)
  }

  const hashIndex = path.indexOf('#')

  if (hashIndex === -1) {
    return null
  }

  return path.slice(hashIndex + 1)
}

export function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId)

  if (!section) {
    return
  }

  const offset = window.innerWidth < 768 ? 86 : 104
  const top = section.getBoundingClientRect().top + window.scrollY - offset

  window.scrollTo({
    top: Math.max(top, 0),
    behavior: 'smooth',
  })
}

export function navigateTo(path: string) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new Event('safegoer:navigate'))
}

export function handleInternalNavigation(
  event: MouseEvent<HTMLAnchorElement>,
  path: string,
) {
  if (
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('http://') ||
    path.startsWith('https://')
  ) {
    return
  }

  const targetId = getHashTarget(path)

  if (targetId) {
    event.preventDefault()

    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState({}, '', '/')
      window.dispatchEvent(new Event('safegoer:navigate'))
    }

    window.setTimeout(() => scrollToSection(targetId), 0)

    return
  }

  event.preventDefault()
  navigateTo(path)
}

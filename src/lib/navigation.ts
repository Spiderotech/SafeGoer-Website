import type { MouseEvent } from 'react'

export function navigateTo(path: string) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new Event('safegoer:navigate'))
}

export function handleInternalNavigation(
  event: MouseEvent<HTMLAnchorElement>,
  path: string,
) {
  if (path.startsWith('mailto:')) {
    return
  }

  if (path.startsWith('#')) {
    if (window.location.pathname !== '/') {
      event.preventDefault()
      navigateTo(`/${path}`)
    }

    return
  }

  event.preventDefault()
  navigateTo(path)
}

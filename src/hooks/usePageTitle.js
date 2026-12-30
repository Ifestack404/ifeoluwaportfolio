import { useEffect } from 'react'

const SITE = 'https://ifeoluwaportfolio-ten.vercel.app'

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const match = selector.match(/\[(name|property)="([^"]+)"\]/)
    if (match) el.setAttribute(match[1], match[2])
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

/**
 * Per-page SEO: title, description, canonical, Open Graph and Twitter cards
 * follow the route, so every page is shareable and indexable on its own URL.
 */
export default function usePageTitle(meta) {
  useEffect(() => {
    if (!meta) return
    const path = window.location.pathname.replace(/\/+$/, '') || '/'
    const url = SITE + (path === '/' ? '/' : path)

    document.title = meta.title
    if (meta.description) {
      setMeta('meta[name="description"]', 'content', meta.description)
      setMeta('meta[property="og:description"]', 'content', meta.description)
      setMeta('meta[name="twitter:description"]', 'content', meta.description)
    }
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[property="og:url"]', 'content', url)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)
  }, [meta?.title, meta?.description])
}

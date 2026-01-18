/* =========================
   Theme
========================= */

export function setThemeFromStorage() {
  const root = document.documentElement
  const theme = localStorage.getItem('theme') || 'dark'

  root.classList.toggle('dark', theme === 'dark')
  root.classList.toggle('light', theme === 'light')
}

/* =========================
   Reveal on scroll
========================= */

let revealHandler = null

export function initReveal() {
  const elements = document.querySelectorAll('.reveal')
  if (!elements.length) return

  const onScroll = () => {
    const viewportHeight = window.innerHeight

    elements.forEach(el => {
      const { top } = el.getBoundingClientRect()
      if (top < viewportHeight - 80) {
        el.classList.add('visible')
      }
    })
  }

  onScroll()

  if (revealHandler) {
    window.removeEventListener('scroll', revealHandler)
  }

  revealHandler = onScroll
  window.addEventListener('scroll', onScroll, { passive: true })

  return () => {
    window.removeEventListener('scroll', onScroll)
    revealHandler = null
  }
}

/* =========================
   Scroll progress bar
========================= */

let progressHandler = null

export function initProgress() {
  const bar = document.querySelector('.progress-bar')
  if (!bar) return

  const update = () => {
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight

    const percent =
      scrollHeight > 0
        ? (window.scrollY / scrollHeight) * 100
        : 0

    bar.style.width = `${percent}%`
  }

  update()

  if (progressHandler) {
    window.removeEventListener('scroll', progressHandler)
  }

  progressHandler = update
  window.addEventListener('scroll', update, { passive: true })

  return () => {
    window.removeEventListener('scroll', update)
    progressHandler = null
  }
}

/* =========================
   Demo thumbnails
========================= */

export function setDemoThumbs() {
  document.querySelectorAll('.thumb').forEach((el, i) => {
    if (!el.style.backgroundImage) {
      el.style.backgroundImage = `url("https://picsum.photos/seed/acg${i}/900/600")`
    }
  })
}

/* =========================
   Smooth scroll
========================= */

export function scrollToElement(selector) {
  const el = document.querySelector(selector)
  if (!el) return

  el.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

/* =========================
   Utils
========================= */

export function formatDate(dateString) {
  if (!dateString) return ''

  const date = new Date(dateString)
  const now = new Date()

  const diffMs = now - date
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffDays < 0) return date.toLocaleDateString()
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays}d ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
  })
}

export function truncateText(text = '', maxLength = 150) {
  if (typeof text !== 'string') return ''
  if (text.length <= maxLength) return text

  return text.slice(0, maxLength).trim() + '…'
}

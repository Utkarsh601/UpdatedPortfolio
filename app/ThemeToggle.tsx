'use client'

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement
    const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = current === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Storage may be disabled. */ }
  }

  return <button className="theme-toggle" type="button" onClick={toggleTheme}>
    <span className="theme-to-light"><span aria-hidden="true">☀</span><span className="theme-sr">Switch to light theme</span></span>
    <span className="theme-to-dark"><span aria-hidden="true">☾</span><span className="theme-sr">Switch to dark theme</span></span>
  </button>
}

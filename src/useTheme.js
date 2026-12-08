import { useEffect, useState } from 'react'

// Light mode by default; night mode adds the "dark" class to <html>.
// The choice is saved in localStorage. index.html applies it before the
// page renders, so there is no flash of the wrong theme.
const STORAGE_KEY = 'pinkgym-theme'

const isDark = () => document.documentElement.classList.contains('dark')

export function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // Storage can be blocked (private mode); the theme still applies.
  }
  window.dispatchEvent(new Event('themechange'))
}

// Returns true while night mode is on, and re-renders when it changes.
export function useIsDark() {
  const [dark, setDark] = useState(isDark)

  useEffect(() => {
    const update = () => setDark(isDark())
    window.addEventListener('themechange', update)
    return () => window.removeEventListener('themechange', update)
  }, [])

  return dark
}

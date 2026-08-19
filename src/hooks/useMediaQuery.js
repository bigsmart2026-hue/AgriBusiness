import { useState, useEffect } from 'react'

const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return matches
}

export function useBreakpoint(breakpoint) {
  const px = breakpoints[breakpoint] || Number(breakpoint)
  return useMediaQuery(`(min-width: ${px}px)`)
}

export function useIsMobile() {
  return !useBreakpoint('md')
}

export function useIsTablet() {
  const isMd = useBreakpoint('md')
  const isLg = useBreakpoint('lg')
  return isMd && !isLg
}

export function useIsDesktop() {
  return useBreakpoint('lg')
}

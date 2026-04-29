import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    // Reset previously revealed elements so they animate fresh on new page
    document.querySelectorAll('.reveal.visible').forEach((el) => el.classList.remove('visible'))

    // Small delay to allow DOM to render after route change
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => observer.observe(el))
    }, 50)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [pathname])
}

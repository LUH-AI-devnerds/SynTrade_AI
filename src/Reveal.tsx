import { type CSSProperties, type ElementType, useEffect, useRef, useState } from 'react'

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(getPrefersReducedMotion)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

type RevealProps = {
  as?: ElementType
  children: React.ReactNode
  className?: string
  delay?: number
}

export function Reveal({ as: Tag = 'div', children, className = '', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      setVisible(true)
      return
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true)
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  return (
    <Tag
      ref={ref as never}
      className={`reveal-base ${visible ? 'reveal-visible' : ''} ${className}`.trim()}
      style={
        {
          '--reveal-delay': reduced ? '0ms' : `${delay}ms`,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  )
}

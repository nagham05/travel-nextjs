"use client"

import { ReactNode, useEffect, useRef, useState } from "react"

type RevealProps = {
  children: ReactNode;
  className?: string;
  once?: boolean;
  rootMargin?: string;
  threshold?: number | number[];
};

const Reveal = ({ children, className = "", once = true, rootMargin = "0px 0px -10% 0px", threshold = 0.1 }: RevealProps) => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (once) {
              observer.unobserve(entry.target)
            }
          } else if (!once) {
            setIsVisible(false)
          }
        })
      },
      { root: null, rootMargin, threshold }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [once, rootMargin, threshold])

  return (
    <div ref={ref} className={`reveal-container ${isVisible ? "reveal-in" : "reveal-out"} ${className}`}>
      {children}
    </div>
  )
}

export default Reveal



import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader({ onComplete }) {
  const ref = useRef(null)
  const counterRef = useRef(null)
  const fillRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    const counter = { value: 0 }

    // Liquid fill animation
    tl.to(fillRef.current, {
      height: '100%',
      duration: 2.2,
      ease: 'power2.inOut',
      delay: 0.3
    })

    gsap.to(counter, {
      value: 100, 
      duration: 2.2,
      ease: 'power2.inOut',
      delay: 0.3,
      onUpdate: () => {
        if (counterRef.current) counterRef.current.textContent = Math.round(counter.value) + '%'
      },
      onComplete: () => {
        gsap.to(ref.current, {
          yPercent: -100, duration: 1,
          ease: 'power4.inOut', delay: 0.3,
          onComplete: () => {
            if (ref.current) ref.current.style.display = 'none'
            onComplete?.()
          }
        })
      }
    })
  }, [onComplete])

  return (
    <div className="loader" ref={ref}>
      <div className="loader-logo-wrap">
        <div className="loader-logo-fill" ref={fillRef} />
      </div>
      <div className="loader-percentage" ref={counterRef}>0%</div>
      <div className="loader-notice">Best experienced on desktop</div>
    </div>
  )
}

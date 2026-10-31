import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const images = [
  { src: '/visuals/visual-1.webp', w: 240, h: 244, x: -280 },
  { src: '/visuals/visual-2.webp', w: 220, h: 248, x: 250 },
  { src: '/visuals/visual-3.webp', w: 230, h: 230, x: -130 },
  { src: '/visuals/visual-4.webp', w: 190, h: 295, x: 190 },
  { src: '/visuals/visual-5.webp', w: 250, h: 250, x: -340 },
  { src: '/visuals/visual-6.webp', w: 220, h: 275, x: 300 },
  { src: '/visuals/visual-7.webp', w: 240, h: 240, x: -180 },
]

export default function FloatingVisuals() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add({
      isMobile: "(max-width: 768px)",
      isDesktop: "(min-width: 769px)"
    }, (context) => {
      let { isMobile } = context.conditions
      const scaleX = isMobile ? 0.4 : 1

      const ctx = gsap.context(() => {
        const imgs = section.querySelectorAll('.floating-img')
        
        const staggerAmount = 1
        const imgDuration = 4
        // Paced smoothly for 7 floating visuals
        const scrollHeight = `+=${window.innerHeight * (isMobile ? 2.4 : 3.5)}` 

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: scrollHeight,
            pin: true,
            scrub: 1,
          }
        })

        imgs.forEach((img, i) => {
          const data = images[i]
          
          gsap.set(img, {
            y: window.innerHeight + 200,
            x: data.x * scaleX,
            rotation: 0,
            // Removed mobile scale down so it matches desktop size exactly
          })
          
          tl.to(img, {
            y: -window.innerHeight - 400,
            ease: 'none',
            duration: imgDuration,
          }, i * staggerAmount)
        })
        
      }, sectionRef)
      return () => ctx.revert()
    })
    
    return () => mm.revert()
  }, [])

  return (
    <section className="floating-visuals" ref={sectionRef}>
      <div className="floating-visuals-sticky">
        <h2 className="floating-visuals-title">
          Some visuals<br />designed by me.
        </h2>
        {images.map((img, i) => (
          <div
            className="floating-img"
            key={i}
            style={{ width: img.w, height: img.h }}
          >
            <img src={img.src} alt={`Visual ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}

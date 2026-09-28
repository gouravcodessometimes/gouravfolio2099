import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const images = [
  { src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=400&fit=crop', w: 220, h: 280, x: -280 },
  { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=220&fit=crop', w: 260, h: 180, x: 240 },
  { src: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=280&h=350&fit=crop', w: 200, h: 300, x: -120 },
  { src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=320&h=240&fit=crop', w: 280, h: 200, x: 160 },
  { src: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=240&h=320&fit=crop', w: 180, h: 260, x: -340 },
  { src: 'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=300&h=200&fit=crop', w: 240, h: 170, x: 320 },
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
        // Use 2x height for mobile so it's not a chore to scroll, but not too fast
        const scrollHeight = `+=${window.innerHeight * (isMobile ? 2 : 3)}` 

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

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const baseHobbies = [
  { img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80', name: 'Music' },
  { img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80', name: 'Reading' },
  { img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&q=80', name: 'Gaming' },
  { img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=300&q=80', name: 'Coffee' },
  { img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&q=80', name: 'Fitness' },
  { img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&q=80', name: 'Cinema' },
  { img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=300&q=80', name: 'Travel' },
]

// Duplicate less times to increase spacing between items
const hobbies = [...baseHobbies, ...baseHobbies, ...baseHobbies]

export default function Hobbies() {
  const sectionRef = useRef(null)
  const wheelRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const wheel = wheelRef.current
    if (!section || !wheel) return

    const ctx = gsap.context(() => {
      // Endless rotation + scroll scrub
      // 1. Endless idle rotation
      gsap.to(wheel, {
        rotation: -360,
        duration: 80,
        ease: 'none',
        repeat: -1
      })

      // 2. Extra rotation injected on scroll
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          gsap.to(wheel, {
            rotation: `-=${self.getVelocity() / 50}`, // Spin based on scroll velocity
            duration: 0.5,
            overwrite: 'auto',
          })
          // Fallback to idle rotation after scroll stops
          gsap.delayedCall(0.5, () => {
            gsap.to(wheel, {
              rotation: '-=360',
              duration: 80,
              ease: 'none',
              repeat: -1,
              overwrite: 'auto'
            })
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hobbies" id="hobbies" ref={sectionRef}>
      <div className="hobbies-top">
        <span className="section-label">(08) Interests</span>
        <h2 className="hobbies-title">When I'm Not Designing</h2>
      </div>

      <div className="hobbies-arc-container">
        <div className="hobbies-wheel" ref={wheelRef}>
          {hobbies.map((h, i) => {
            const angle = (i / hobbies.length) * 360
            return (
              <div
                className="hobby-arc-card"
                key={i}
                style={{
                  transform: `rotate(${angle}deg) translateY(var(--hobby-radius))`
                }}
              >
                <div className="hobby-arc-img">
                  <img src={h.img} alt={h.name} />
                </div>
                <span className="hobby-arc-name">{h.name}</span>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* White fade at bottom to clip the bottom half of the circle */}
      <div className="hobbies-fade-bottom" />
    </section>
  )
}

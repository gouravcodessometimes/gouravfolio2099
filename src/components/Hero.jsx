import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import HeroLiquidVideo from './HeroLiquidVideo'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const services = ['Brand Identity', 'UI/UX Design', 'Web Design', 'Art Direction', 'Visual Design', 'Interaction', 'Typography']

export default function Hero({ loaded }) {
  const [time, setTime] = useState('')
  const heroRef = useRef(null)

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleString('en-US', {
        hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata'
      }) + ' IST')
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!loaded) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.to('.hero-line', {
        y: 0, opacity: 1, duration: 1.2, stagger: 0.14, ease: 'power3.out'
      })
        .to('.hero-intro-line', {
          y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out'
        }, '-=0.7')
        .to('.hero-service', {
          y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out'
        }, '-=0.4')
        .to('.hero-video-wrap', {
          y: 0, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.2, ease: 'power3.inOut'
        }, 0.2)

      // Video shrink on scroll — scale and move down slightly
      gsap.fromTo('.hero-video-wrap', {
        scale: 1,
        y: 0,
        borderRadius: '0px',
      }, {
        scale: 0.55,
        y: 250,
        borderRadius: '32px',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'center top',
          scrub: 1,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [loaded])

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-editorial">
        <div className="hero-content">
          <div className="hero-title">
            <h1>
              <span className="hero-title-line">
                <span className="hero-line">Multidisciplinary</span>
              </span>
              <span className="hero-title-line">
                <span className="hero-line"><em>Product Designer</em><span style={{ color: '#737373' }}>™</span></span>
              </span>
            </h1>
          </div>
          <div className="hero-intro">
            <span className="hero-intro-line-wrap hero-intro-header">
              <span className="hero-intro-line hero-intro-label">(01) Hero</span>
            </span>
            <p className="hero-intro-text">
              <span className="hero-intro-line-wrap">
                <span className="hero-intro-line">
                  With an <span className="hero-dark">Engineer’s Mind</span>
                </span>
              </span>
              <span className="hero-intro-line-wrap">
                <span className="hero-intro-line">
                  And a <span className="hero-dark">Designer’s Eye</span>.
                </span>
              </span>
            </p>
          </div>
        </div>
        <div className="hero-video-meta">
          <div className="meta-item">
            <span className="meta-label">Time</span>
            <span className="meta-value">{time}</span>
          </div>
          <div className="meta-item meta-item--center">
            <span className="meta-label">Based in</span>
            <span className="meta-value">IN</span>
          </div>
          <div className="meta-item meta-item--right">
            <span className="meta-label">Currently</span>
            <span className="meta-value">Available for Projects</span>
          </div>
        </div>
      </div>

      <div className="hero-video-wrap">
        <HeroLiquidVideo videoUrl="/hero-video.mp4" />
        <div className="hero-video-overlay">
          <div className="hero-services-wrap">
            <div className="hero-services">
              {/* Original items */}
              {services.map(s => (
                <div className="hero-service" key={s}>
                  <span>{s}</span>
                  <span className="hero-service-line" />
                </div>
              ))}
              {/* Duplicate items for infinite marquee on mobile */}
              <div className="hero-service-duplicates">
                {services.map(s => (
                  <div className="hero-service" key={`dupe-${s}`}>
                    <span>{s}</span>
                    <span className="hero-service-line" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-scroll-indicator">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

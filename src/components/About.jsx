import { useEffect, useRef, useState, useCallback, Fragment } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ABOUT_HEADLINE_WORDS = "I'm Gourav - a Multidisciplinary designer working across products, interfaces and visual systems. Backed by a computer science background, I use AI fluently to turn my designs into working code and live products.".split(' ')

const ABOUT_PARAGRAPHS = [
  "I'm a B.Tech CSE undergrad and a multidisciplinary product designer with an unending love for my craft and, honestly, pretty much all things creative.",
  "UI/UX, product design, visual design, graphic design, branding, interaction, motion, illustration, creative coding, AI-assisted development. If it involves making something meaningful, beautiful, or interesting, there's a good chance I'll love exploring it.",
  "I believe love is a big part of what drives my work. I want to build products that people genuinely love using, looking at, and spending time with. Things that feel intuitive, thoughtful, and comfortable to be around, while satisfying that little part of me that has always been in love with art.",
  "I'm both research-driven and intuition-led, with a Batman-level obsession with preparation. I like observing, asking questions, digging deeper, exploring possibilities, and figuring out how things could be better. I'm always looking for opportunities to learn, experiment, and make something awesome. I care about the details, I work on my taste, and I'm always trying to get a little better at what I do. I tend to revisit my designs across multiple sittings, look at them with fresh eyes, question my decisions, spot flaws, and keep iterating until things feel right. I listen to feedback and believe there's always room to improve.",
  "I'm also fascinated by the space where design and technology meet. I use AI as an assistant to my inner artist, taking ideas from design to working code with tools like Antigravity and Claude. I enjoy turning my designs into live, functional experiences and using AI to bridge the gap between design and development. It also helps me collaborate with my developer teammates, contribute to implementation, and occasionally make their lives a little easier (and be a little less cruel to them). For me, AI isn't a replacement for the creative process. It's another way to explore ideas, bring them to life, and push what I can make a little further.",
  "I'm open to working across domains and exploring opportunities in product design, UI/UX, and other design and creative roles. I'm less attached to staying in one box and more interested in doing good work, learning from the people around me, and making things worth putting out into the world.",
  "Outside of design, you'll probably find me falling into some completely random rabbit hole. Design, art, tech, AI, science, space, history, wildlife, psychology, pop culture, music, photography, or just some oddly specific thing the internet convinced me to look into. And sometimes, honestly, just binging YouTube for hours.",
  "I guess I'm just someone who's endlessly curious, deeply invested in making things, and always looking for something new to learn, notice, or fall in love with.",
];

const ABOUT_CLOSING = "Still learning. Still experimenting. Still figuring things out. Always making."

const DRAWER_PHOTOS = [
  { id: 1, label: 'Photos coming soon' },
  { id: 2, label: 'Photos coming soon' },
  { id: 3, label: 'Photos coming soon' },
  { id: 4, label: 'Photos coming soon' },
  { id: 5, label: 'Photos coming soon' },
  { id: 6, label: 'Photos coming soon' },
]

export default function About() {
  const sectionRef = useRef(null)
  const cursorImgRef = useRef(null)
  const drawerRef = useRef(null)
  const backdropRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add({
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)"
    }, (context) => {
      const { isDesktop } = context.conditions

      // Headline word-by-word scroll color scrub in reading order
      gsap.fromTo('.ac-title .ac-word',
        { color: '#d2d1cc' },
        {
          color: '#12110D',
          duration: 0.2,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ac-title',
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.3,
          }
        }
      )

      // Desktop Only: cursor follower image with weight, inertia & subtle tilt
      if (isDesktop) {
        const section = sectionRef.current
        const cursorImg = cursorImgRef.current

        if (section && cursorImg) {
          let mouseX = 0
          let mouseY = 0
          let currentX = 0
          let currentY = 0
          let targetX = 0
          let targetY = 0
          let vx = 0
          let isHovered = false
          let hasInitialized = false
          let rafId = null

          // Initial state: centered on anchor, tilted -5deg, invisible
          gsap.set(cursorImg, {
            xPercent: -50,
            yPercent: -50,
            scale: 0.85,
            opacity: 0,
            rotation: -5,
            force3D: true
          })

          const onMouseMove = (e) => {
            mouseX = e.clientX
            mouseY = e.clientY
            const rect = section.getBoundingClientRect()
            const inside = (
              mouseX >= rect.left &&
              mouseX <= rect.right &&
              mouseY >= rect.top &&
              mouseY <= rect.bottom
            )

            if (inside) {
              targetX = mouseX - rect.left
              targetY = mouseY - rect.top

              if (!isHovered) {
                isHovered = true
                if (!hasInitialized) {
                  currentX = targetX
                  currentY = targetY
                  hasInitialized = true
                }
                gsap.to(cursorImg, {
                  opacity: 1,
                  scale: 1,
                  duration: 0.45,
                  ease: 'power2.out',
                  overwrite: 'auto'
                })
                document.body.classList.add('in-about-section')
              }
            } else if (isHovered) {
              isHovered = false
              gsap.to(cursorImg, {
                opacity: 0,
                scale: 0.85,
                duration: 0.35,
                ease: 'power2.in',
                overwrite: 'auto'
              })
              document.body.classList.remove('in-about-section')
            }
          }

          const onScroll = () => {
            if (!isHovered && !hasInitialized) return
            const rect = section.getBoundingClientRect()
            const inside = (
              mouseX >= rect.left &&
              mouseX <= rect.right &&
              mouseY >= rect.top &&
              mouseY <= rect.bottom
            )

            if (inside) {
              targetX = mouseX - rect.left
              targetY = mouseY - rect.top
            } else if (isHovered) {
              isHovered = false
              gsap.to(cursorImg, {
                opacity: 0,
                scale: 0.85,
                duration: 0.35,
                ease: 'power2.in',
                overwrite: 'auto'
              })
              document.body.classList.remove('in-about-section')
            }
          }

          const render = () => {
            // Weight and inertia physics
            vx = (targetX - currentX) * 0.08
            const vy = (targetY - currentY) * 0.08
            currentX += vx
            currentY += vy

            // Subtle dynamic tilt reacting to horizontal momentum with resting tilt at -5deg
            const tilt = -5 + Math.max(-8, Math.min(8, vx * 0.35))

            gsap.set(cursorImg, {
              xPercent: -50,
              yPercent: -50,
              x: currentX,
              y: currentY,
              rotation: tilt,
              force3D: true
            })

            rafId = requestAnimationFrame(render)
          }

          window.addEventListener('mousemove', onMouseMove, { passive: true })
          window.addEventListener('scroll', onScroll, { passive: true })
          rafId = requestAnimationFrame(render)

          return () => {
            window.removeEventListener('mousemove', onMouseMove)
            window.removeEventListener('scroll', onScroll)
            if (rafId) cancelAnimationFrame(rafId)
            document.body.classList.remove('in-about-section')
          }
        }
      }

      ScrollTrigger.refresh()
    }, sectionRef)

    return () => mm.revert()
  }, [])

  const openDrawer = useCallback(() => {
    if (isOpen) return
    setIsOpen(true)
    document.body.style.overflow = 'hidden'
    window.lenis?.stop()

    const drawer = drawerRef.current
    const backdrop = backdropRef.current

    gsap.set(backdrop, { display: 'block' })
    gsap.to(backdrop, { opacity: 1, duration: 0.4, ease: 'power2.out' })

    gsap.set(drawer, { display: 'flex' })
    gsap.fromTo(drawer,
      { x: '100%' },
      { x: '0%', duration: 0.6, ease: 'power3.out' }
    )

    // Stagger photo ticker & paragraphs
    gsap.fromTo('.ac-drawer-ticker-wrap',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, delay: 0.22, ease: 'power2.out' }
    )
    gsap.fromTo('.ac-drawer-para',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.04, duration: 0.45, delay: 0.32, ease: 'power2.out' }
    )
    gsap.fromTo('.ac-drawer-closing',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, delay: 0.65, ease: 'power2.out' }
    )
    gsap.fromTo('.ac-drawer-mobile-extra',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, delay: 0.75, ease: 'power2.out' }
    )
  }, [isOpen])

  const closeDrawer = useCallback(() => {
    if (!isOpen) return
    const drawer = drawerRef.current
    const backdrop = backdropRef.current

    gsap.to(drawer, {
      x: '100%',
      duration: 0.45,
      ease: 'power3.in',
      onComplete: () => { drawer.style.display = 'none' }
    })
    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.35,
      delay: 0.1,
      ease: 'power2.in',
      onComplete: () => {
        backdrop.style.display = 'none'
        document.body.style.overflow = ''
        window.lenis?.start()
        setIsOpen(false)
      }
    })
  }, [isOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape' && isOpen) closeDrawer() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, closeDrawer])

  return (
    <>
      <section className="about-compact" id="about" ref={sectionRef}>
        {/* Floating cursor follower image (Desktop only) */}
        <div className="ac-cursor-image-wrap" ref={cursorImgRef} aria-hidden="true">
          <img src="/cover.webp" alt="" className="ac-cursor-img" />
        </div>

        <div className="ac-container">

          {/* Intro — Centered */}
          <div className="ac-intro-centered">
            <span className="section-label">(02) About</span>
            <h2 className="ac-title">
              {ABOUT_HEADLINE_WORDS.map((word, idx) => (
                <Fragment key={idx}>
                  <span className="ac-word">{word}</span>
                  {word === 'Gourav' ? '\u00A0' : (idx < ABOUT_HEADLINE_WORDS.length - 1 ? ' ' : '')}
                </Fragment>
              ))}
            </h2>
            <div className="ac-btn-wrap">
              <button
                type="button"
                className="ac-about-btn"
                onClick={openDrawer}
                aria-label="Read full story about Gourav"
                data-cursor="Read"
                data-cursor-theme="light"
              >
                <span>More About Me</span>
                <svg
                  className="ac-btn-arrow"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* ROW 2 — Stats (left) & Testimonials (right) */}
          <div className="ac-row-2">
            <div className="ac-stats-wrap">
              <span className="ac-tag">Stats</span>
              <div className="ac-stats">
                <div className="ac-stat"><h4>150+</h4><span>Screens</span></div>
                <div className="ac-stat"><h4>10+</h4><span>Projects</span></div>
                <div className="ac-stat"><h4>2+</h4><span>Years</span></div>
              </div>
            </div>

            <div className="ac-testimonials-wrap">
              <span className="ac-tag">What People Say</span>
              <div className="ac-marquee">
                <div className="ac-marquee-inner">
                  {/* Items */}
                  <div className="ac-review-item"><p>"Gourav has a really good taste for designing visuals and coming up with new ideas and is good with teamwork and collaboration as well."</p><span>— Gagan · Designer</span></div>
                  <div className="ac-review-item"><p>"Splendid work on the team project Lume we did together, great sense of workflow and good adaptation according to software requirements."</p><span>— Achintya Narula · Team Member</span></div>
                  <div className="ac-review-item"><p>"He is genuinely good at what he does. He creates clean, user-friendly designs and pays attention to the details that make an interface feel intuitive. He's creative, reliable, and easy to work with."</p><span>— Akshat Jain · Collaborator</span></div>

                  {/* Duplicates for infinite scrolling */}
                  <div className="ac-review-item"><p>"Gourav has a really good taste for designing visuals and coming up with new ideas and is good with teamwork and collaboration as well."</p><span>— Gagan · Designer</span></div>
                  <div className="ac-review-item"><p>"Splendid work on the team project Lume we did together, great sense of workflow and good adaptation according to software requirements."</p><span>— Achintya Narula · Team Member</span></div>
                  <div className="ac-review-item"><p>"He is genuinely good at what he does. He creates clean, user-friendly designs and pays attention to the details that make an interface feel intuitive. He's creative, reliable, and easy to work with."</p><span>— Akshat Jain · Collaborator</span></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Side drawer — slides in from right */}
      <div className="ac-drawer-backdrop" ref={backdropRef} style={{ display: 'none', opacity: 0 }} onClick={closeDrawer} />
      <div
        className="ac-drawer"
        ref={drawerRef}
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        style={{ display: 'none', transform: 'translateX(100%)' }}
      >
        <div className="ac-drawer-header">
          <h3 className="ac-drawer-title">A little about me</h3>
          <button
            type="button"
            className="ac-drawer-close"
            onClick={closeDrawer}
            aria-label="Close"
            data-cursor="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M18 6L6 18" /><path d="M6 6l12 12" /></svg>
          </button>
        </div>

        <div
          className="ac-drawer-body"
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {/* Photo Carousel Ticker Marquee — aligned with text margins */}
          <div className="ac-drawer-ticker-wrap">
            <div className="ac-drawer-ticker">
              <div className="ac-drawer-ticker-track">
                {/* Primary set */}
                {DRAWER_PHOTOS.map((item) => (
                  <div className="ac-drawer-photo-card" key={item.id} data-cursor="Photo coming soon">
                    <div className="ac-photo-placeholder-inner">
                      <div className="ac-photo-icon-wrap">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                          <circle cx="12" cy="13" r="4" />
                        </svg>
                      </div>
                      <span className="ac-photo-coming-soon">photos<br />coming soon</span>
                    </div>
                  </div>
                ))}
                {/* Duplicate set for seamless infinite loop */}
                {DRAWER_PHOTOS.map((item) => (
                  <div className="ac-drawer-photo-card" key={`dupe-${item.id}`} data-cursor="Photo coming soon">
                    <div className="ac-photo-placeholder-inner">
                      <div className="ac-photo-icon-wrap">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                          <circle cx="12" cy="13" r="4" />
                        </svg>
                      </div>
                      <span className="ac-photo-coming-soon">photos<br />coming soon</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {ABOUT_PARAGRAPHS.map((p, i) => (
            <p key={i} className="ac-drawer-para">{p}</p>
          ))}
          <p className="ac-drawer-closing">{ABOUT_CLOSING}</p>
        </div>
      </div>
    </>
  )
}

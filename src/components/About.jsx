import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Top Row scrub animation
      gsap.fromTo('.ac-top-anim', 
        { y: 60, opacity: 0 }, 
        {
          y: 0, opacity: 1, stagger: 0.2,
          scrollTrigger: {
            trigger: '.about-compact',
            start: 'top 85%',
            end: 'top 40%',
            scrub: 1,
          }
        }
      )

      // Bottom Row scrub animation
      gsap.fromTo('.ac-bottom-anim',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.2,
          scrollTrigger: {
            trigger: '.ac-bottom-anim',
            start: 'top 95%',
            end: 'top 70%',
            scrub: 1,
          }
        }
      )

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="about-compact" id="about" ref={sectionRef}>
      <div className="ac-container">
        
        {/* ROW 1 */}
        <div className="ac-photo-wrap ac-top-anim">
          <img src="/cover.jpg" alt="Gourav" className="ac-photo" loading="lazy" />
        </div>

        <div className="ac-text-wrap ac-top-anim">
          <span className="section-label">(02) About</span>
          <h2 className="ac-title" style={{ color: '#737373', fontWeight: '500' }}>
            I'm <span style={{ color: 'var(--dark)' }}>Gourav</span>. A designer working across <span style={{ color: 'var(--dark)' }}>products, interfaces</span> and <span style={{ color: 'var(--dark)' }}>visual systems</span>.
          </h2>
          <p className="ac-desc">I like good systems, strange ideas, sharp typography and making digital things feel a little less digital.</p>
        </div>

        {/* ROW 2 (3 Columns) */}
        <div className="ac-currently ac-bottom-anim">
          <span className="ac-tag">Currently</span>
          <p className="ac-text">UI/UX Lead @ GDG SBSSU<br/>Accepting Freelance Projects</p>
        </div>

        <div className="ac-stats-wrap ac-bottom-anim">
          <span className="ac-tag">Experience</span>
          <div className="ac-stats">
            <div className="ac-stat"><h4>100+</h4><span>Screens</span></div>
            <div className="ac-stat"><h4>20+</h4><span>Projects</span></div>
            <div className="ac-stat"><h4>3+</h4><span>Years</span></div>
          </div>
        </div>

        <div className="ac-testimonials-wrap ac-bottom-anim">
          <span className="ac-tag">What People Say</span>
          <div className="ac-marquee">
            <div className="ac-marquee-inner">
              {/* Items */}
              <div className="ac-review-item"><p>"Gourav brings a very different perspective to the design process."</p><span>— Aarav Sharma</span></div>
              <div className="ac-review-item"><p>"He doesn't just make things look good. He makes them make sense."</p><span>— Tanya Mehta</span></div>
              <div className="ac-review-item"><p>"One of the most thoughtful designers I've worked with."</p><span>— Rishabh Jain</span></div>
              
              {/* Duplicates for infinite scrolling */}
              <div className="ac-review-item"><p>"Gourav brings a very different perspective to the design process."</p><span>— Aarav Sharma</span></div>
              <div className="ac-review-item"><p>"He doesn't just make things look good. He makes them make sense."</p><span>— Tanya Mehta</span></div>
              <div className="ac-review-item"><p>"One of the most thoughtful designers I've worked with."</p><span>— Rishabh Jain</span></div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    name: 'Lume',
    category: 'Mobile App Design',
    desc: 'Cozy Mental Wellness & Dopamine Detox App - mood tracking and mindful habit building.',
    tags: ['Figma', 'FigJam', 'Illustrator'],
    bg: '#1a1a1a',
    status: 'Live',
    img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80'
  },
  {
    name: 'Be Me',
    category: 'Web App Redesign',
    desc: 'Accessibility-Focused UI Redesign - Top 10 among 300+ entries.',
    tags: ['Figma', 'WCAG', 'Photoshop'],
    bg: '#1f1f1f',
    status: 'College Project',
    img: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=800&q=80'
  },
  {
    name: 'Prochien',
    category: 'Product Design',
    desc: 'Indian-Oriented Health & Diet Fitness App - complete UI/UX and branding.',
    tags: ['Figma', 'Illustrator', 'Photoshop'],
    bg: '#141414',
    status: 'Ongoing',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80'
  },
  {
    name: 'Aura',
    category: 'Brand Identity',
    desc: 'Modern visual identity and design system for a fintech startup.',
    tags: ['Figma', 'Branding', 'Typography'],
    bg: '#222222',
    status: 'Coming Soon',
    img: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=800&q=80'
  }
]

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.ps-card')
      
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return; // Last card doesn't scale down
        
        gsap.to(card, {
          scale: 0.95,
          scrollTrigger: {
            trigger: cards[i + 1], // Animation tied to the next card coming up
            start: "top 90%",
            end: "top 15%", // When it reaches the sticky position
            scrub: true,
          }
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="projects-stacked" id="projects" ref={sectionRef}>
      <div className="ps-container">
        
        <div className="ps-header">
          <span className="section-label">(04) Selected Work</span>
          <h2 className="ps-title">Stuff I've Built</h2>
        </div>

        <div className="ps-cards-wrapper">
          {projects.map((p, i) => (
            <div className="ps-card" key={i}>
              <div className="ps-card-inner" style={{ backgroundColor: p.bg }} data-cursor="View Project" data-cursor-theme="light">
                <div className="ps-content">
                  <div className="ps-meta">
                    <div className="ps-meta-left">
                      <span className="ps-num">0{i + 1}</span>
                      <span className="ps-category">{p.category}</span>
                    </div>
                    {p.status && <span className="ps-status">{p.status}</span>}
                  </div>
                  <h3 className="ps-name">{p.name}</h3>
                  <p className="ps-desc">{p.desc}</p>
                  <div className="ps-tags">
                    {p.tags.map(t => <span key={t}>{t}</span>)}
                  </div>
                </div>
                <div className="ps-image">
                  <img src={p.img} alt={p.name} />
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  )
}

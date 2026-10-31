import { useState, useRef } from 'react'
import gsap from 'gsap'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const overlayRef = useRef(null)

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    if (next) {
      gsap.to('.menu-link', { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, delay: 0.2, ease: 'power3.out' })
      gsap.to('.menu-sublink', { y: 0, opacity: 1, duration: 0.5, stagger: 0.04, delay: 0.4, ease: 'power3.out' })
    } else {
      gsap.to('.menu-link, .menu-sublink', { y: 20, opacity: 0, duration: 0.3, stagger: 0.02, ease: 'power2.in' })
    }
  }

  const go = (href) => {
    setMenuOpen(false)
    gsap.to('.menu-link, .menu-sublink', { y: 20, opacity: 0, duration: 0.25, stagger: 0.02, ease: 'power2.in' })
    const el = document.querySelector(href)
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 500)
  }

  return (
    <>
      <nav className="nav">
        <a href="#" className="nav-logo" data-cursor>
          <img src="/logo2.svg" alt="Gouravfolio" className="nav-logo-mark" />
          <span className="nav-logo-text">Gourav<span>folio</span></span>
        </a>
        <button
          className={`nav-menu-btn ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          data-cursor
          aria-label="Menu"
        >
          <span className="line" /><span className="line" /><span className="line" />
        </button>
      </nav>

      <div className={`menu-overlay ${menuOpen ? 'active' : ''}`} ref={overlayRef}>
        <button className="menu-close" onClick={toggleMenu} data-cursor aria-label="Close Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div className="menu-inner">
          <div className="menu-group">
            <span className="menu-label">Sitemap</span>
            <div className="menu-links">
              <a href="#hero" className="menu-link" data-cursor onClick={(e) => { e.preventDefault(); go('#hero') }}>Home</a>
              <a href="#about" className="menu-link" data-cursor onClick={(e) => { e.preventDefault(); go('#about') }}>About</a>
              <a href="#experience" className="menu-link" data-cursor onClick={(e) => { e.preventDefault(); go('#experience') }}>Experience</a>
              <a href="#projects" className="menu-link" data-cursor onClick={(e) => { e.preventDefault(); go('#projects') }}>Projects</a>
              <a href="#skills" className="menu-link" data-cursor onClick={(e) => { e.preventDefault(); go('#skills') }}>Skills</a>
              <a href="#workflow" className="menu-link" data-cursor onClick={(e) => { e.preventDefault(); go('#workflow') }}>Workflow</a>
            </div>
          </div>
          
          <div className="menu-divider" />
          
          <div className="menu-group">
            <span className="menu-label">Connect</span>
            <div className="menu-sublinks">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a href="mailto:gouravsbssu@gmail.com" className="menu-sublink" data-cursor>
                  gouravsbssu@gmail.com
                </a>
                <button 
                  onClick={() => {
                    const txt = 'gouravsbssu@gmail.com';
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(txt);
                    } else {
                      const textarea = document.createElement('textarea');
                      textarea.value = txt;
                      textarea.style.position = 'fixed';
                      textarea.style.opacity = '0';
                      document.body.appendChild(textarea);
                      textarea.select();
                      try { document.execCommand('copy'); } catch (err) {}
                      document.body.removeChild(textarea);
                    }
                    const btn = document.getElementById('copyBtn')
                    if (btn) {
                      btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
                      setTimeout(() => btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>', 2000)
                    }
                  }}
                  id="copyBtn"
                  style={{ background: 'rgba(253,253,252,0.05)', border: 'none', color: 'var(--light)', padding: '6px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(253,253,252,0.15)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(253,253,252,0.05)'}
                  aria-label="Copy Email"
                  data-cursor
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                </button>
              </div>
              <a href="https://www.linkedin.com/in/gourav-151485330/" target="_blank" rel="noopener noreferrer" className="menu-sublink" style={{ display: 'flex', alignItems: 'center', gap: '6px' }} data-cursor>
                LinkedIn
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
              </a>
              <a href="https://drive.google.com/file/d/1yKUxbo8nq_18jJk906x2SlEY3V3LLAIe/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="menu-sublink" style={{ display: 'flex', alignItems: 'center', gap: '6px' }} data-cursor>
                Resume
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

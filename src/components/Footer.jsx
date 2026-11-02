import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const statuses = [
  { label: 'Watching', value: 'The Lanterns (HBO Max)', duration: '7s' },
  { label: 'Playing', value: 'Grand Theft Auto V', duration: '5s' },
  { label: 'Reading', value: 'Refactoring UI - Adam Wathan & Steve Schoger', duration: '9s' },
  { label: 'Listening', value: 'Daft Punk - Veridis Quo', duration: '6s' }
]

export default function Footer() {
  const [time, setTime] = useState('')
  const [copied, setCopied] = useState(false)
  const [clicks, setClicks] = useState(0)
  const [statusIndex, setStatusIndex] = useState(0)
  const nextStatus = () => setStatusIndex((i) => (i + 1) % statuses.length)
  const prevStatus = () => setStatusIndex((i) => (i - 1 + statuses.length) % statuses.length)
  const marqueeText = "LET'S BUILD SOMETHING EXTRAORDINARY • ".split('')

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleString('en-US', {
        hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata'
      }) + ' IST')
    }
    update()
    const id = setInterval(update, 1000)

    const mm = gsap.matchMedia()

    // DESKTOP ONLY: interactive reveal, subpixel GSAP tween & velocity scroll
    mm.add("(min-width: 769px)", () => {
      let marqueeTween = gsap.to('.footer-marquee-inner', {
        x: () => -(document.querySelector('.footer-marquee-part')?.offsetWidth || 0),
        ease: 'none',
        duration: 15,
        repeat: -1,
        paused: true,
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x)) // Ensures exact subpixel smoothing
        }
      });

      // Handle resize to update the marquee width calculation
      const onResize = () => {
        if (marqueeTween) {
          const progress = marqueeTween.progress();
          marqueeTween.kill();
          marqueeTween = gsap.to('.footer-marquee-inner', {
            x: () => -(document.querySelector('.footer-marquee-part')?.offsetWidth || 0),
            ease: 'none',
            duration: 15,
            repeat: -1,
            paused: false
          });
          marqueeTween.progress(progress);
        }
      };
      window.addEventListener('resize', onResize);

      let tl;

      const st = ScrollTrigger.create({
        trigger: '.footer-marquee',
        start: 'top 95%',
        onEnter: () => {
          if (tl) tl.kill();
          marqueeTween.pause(0); // reset scroll
          marqueeTween.timeScale(1);

          tl = gsap.timeline();

          // Incredibly fast stagger (0.01) so it reveals seamlessly without shimmer
          tl.fromTo('.fm-char',
            { y: "110%" },
            { y: "0%", ease: 'power3.out', duration: 0.6, stagger: 0.01 },
            0
          );
          tl.fromTo('.fm-char-clone',
            { y: "110%" },
            { y: "0%", ease: 'power3.out', duration: 0.6, stagger: 0.01 },
            0
          );

          // Start scrolling at EXACTLY 800ms
          tl.call(() => { marqueeTween.play(); }, null, 0.8);
        },
        onLeaveBack: () => {
          if (tl) tl.kill();
          marqueeTween.pause(0);
          gsap.set('.fm-char, .fm-char-clone', { y: "110%" });
        }
      });

      // Velocity-based scroll effect for marquee speed and direction
      const velSt = ScrollTrigger.create({
        trigger: '.footer-wrap',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          // Only apply if the marquee is currently playing
          if (marqueeTween && !marqueeTween.paused()) {
            const vel = self.getVelocity();
            // Adjust timeScale based on scroll velocity (normal is 1)
            const targetScale = 1 + (vel / 500);

            gsap.to(marqueeTween, {
              timeScale: targetScale,
              duration: 0.2,
              overwrite: 'auto'
            });

            // Return to normal speed when scrolling stops
            gsap.to(marqueeTween, {
              timeScale: 1,
              duration: 0.8,
              delay: 0.2,
              overwrite: 'auto'
            });
          }
        }
      });

      return () => {
        window.removeEventListener('resize', onResize);
        if (tl) tl.kill();
        if (marqueeTween) marqueeTween.kill();
        st.kill();
        velSt.kill();
      };
    });

    // MOBILE ONLY: exact same stagger reveal as desktop, but protected from touch velocity bugs & URL-bar resize loops
    mm.add("(max-width: 768px)", () => {
      // Initial hidden state below overflow clip for the reveal
      gsap.set('.fm-char, .fm-char-clone', { y: "110%" });

      let mobileMarqueeTween = gsap.to('.footer-marquee-inner', {
        x: () => -(document.querySelector('.footer-marquee-part')?.offsetWidth || 0),
        ease: 'none',
        duration: 15,
        repeat: -1,
        paused: true
      });

      let lastWidth = window.innerWidth;
      const onMobileResize = () => {
        // ONLY recalculate if width changed (orientation flip), not on URL-bar scroll resize!
        if (window.innerWidth !== lastWidth) {
          lastWidth = window.innerWidth;
          if (mobileMarqueeTween) {
            const progress = mobileMarqueeTween.progress();
            mobileMarqueeTween.kill();
            mobileMarqueeTween = gsap.to('.footer-marquee-inner', {
              x: () => -(document.querySelector('.footer-marquee-part')?.offsetWidth || 0),
              ease: 'none',
              duration: 15,
              repeat: -1,
              paused: false
            });
            mobileMarqueeTween.progress(progress);
          }
        }
      };
      window.addEventListener('resize', onMobileResize);

      let mobileTl;

      const mobileSt = ScrollTrigger.create({
        trigger: '.footer-marquee',
        start: 'top 95%',
        onEnter: () => {
          if (mobileTl) mobileTl.kill();
          mobileMarqueeTween.pause(0);
          mobileMarqueeTween.timeScale(1);

          mobileTl = gsap.timeline();

          // Identical fast stagger (0.01) reveal as desktop
          mobileTl.fromTo('.fm-char',
            { y: "110%" },
            { y: "0%", ease: 'power3.out', duration: 0.6, stagger: 0.01 },
            0
          );
          mobileTl.fromTo('.fm-char-clone',
            { y: "110%" },
            { y: "0%", ease: 'power3.out', duration: 0.6, stagger: 0.01 },
            0
          );

          // Start continuous scrolling at 800ms
          mobileTl.call(() => {
            mobileMarqueeTween.timeScale(1);
            mobileMarqueeTween.play();
          }, null, 0.8);
        },
        onLeaveBack: () => {
          if (mobileTl) mobileTl.kill();
          mobileMarqueeTween.pause(0);
          gsap.set('.fm-char, .fm-char-clone', { y: "110%" });
        },
        onEnterBack: () => {
          if (mobileMarqueeTween) {
            mobileMarqueeTween.timeScale(1);
            if (mobileMarqueeTween.paused()) {
              mobileMarqueeTween.play();
            }
          }
        }
      });

      return () => {
        window.removeEventListener('resize', onMobileResize);
        if (mobileTl) mobileTl.kill();
        if (mobileMarqueeTween) mobileMarqueeTween.kill();
        mobileSt.kill();
      };
    });

    return () => {
      clearInterval(id)
      mm.revert()
    }
  }, [])

  const handleCopy = () => {
    const txt = 'gouravsbssu@gmail.com'
    if (navigator.clipboard) {
      navigator.clipboard.writeText(txt).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    } else {
      const textarea = document.createElement('textarea')
      textarea.value = txt
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      try { document.execCommand('copy') } catch (err) { }
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <footer className="footer" id="contact">
      <div className="footer-marquee" data-cursor>
        <div className="footer-marquee-inner">
          <div className="footer-marquee-part">
            {marqueeText.map((char, i) => (
              <span className="fm-char" key={`p1-${i}`} style={{ display: 'inline-block', willChange: 'transform' }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
          <div className="footer-marquee-part">
            {marqueeText.map((char, i) => (
              <span className="fm-char-clone" key={`p2-${i}`} style={{ display: 'inline-block', willChange: 'transform' }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-video-wrap">
        <video autoPlay muted loop playsInline className="footer-video-bg">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="footer-content">
          <div className="footer-grid">
            <div className="footer-col">
              <h4 className="footer-col-title">Sitemap</h4>
              <div className="footer-links">
                <a href="#hero" className="footer-link" data-cursor>Home</a>
                <a href="#about" className="footer-link" data-cursor>About</a>
                <a href="#experience" className="footer-link" data-cursor>Experience</a>
                <a href="#projects" className="footer-link" data-cursor>Projects</a>
                <a href="#skills" className="footer-link" data-cursor>Skills</a>
                <a href="#workflow" className="footer-link" data-cursor>Workflow</a>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Socials</h4>
              <div className="footer-links">
                <a href="https://www.linkedin.com/in/gourav-151485330/" target="_blank" rel="noopener noreferrer" className="footer-link" data-cursor>LinkedIn</a>
                <a href="https://github.com/gouravcodessometimes" target="_blank" rel="noopener noreferrer" className="footer-link" data-cursor>GitHub</a>
                <a href="https://www.pinterest.com/randomryuga/" target="_blank" rel="noopener noreferrer" className="footer-link" data-cursor>Pinterest</a>
              </div>
            </div>

            <div className="footer-col footer-col-right">
              <h4 className="footer-col-title">Say Hello</h4>
              <div className="footer-links">
                <div className="footer-email-wrap">
                  <a href="mailto:gouravsbssu@gmail.com" className="footer-link footer-link-main" data-cursor>gouravsbssu@gmail.com</a>
                  <button className="footer-copy-btn" onClick={handleCopy} data-cursor aria-label="Copy Email">
                    {copied ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    )}
                  </button>
                </div>
                <a href="https://drive.google.com/file/d/1yKUxbo8nq_18jJk906x2SlEY3V3LLAIe/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="footer-link footer-link-box" data-cursor>
                  Download Resume
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-left">
              <span className="footer-meta">© 2026 All Rights Reserved.</span>
              <span className="footer-meta">Designed & Developed by Gourav.</span>
            </div>
            <div className="footer-bottom-right">
              <span className="footer-meta">Local Time: {time}</span>
            </div>
          </div>
        </div>
      </div>

      {/* "Currently" Easter Egg Card */}
      <div className="visiting-card" data-cursor>
        <div className="vc-pull-tab">CURRENTLY</div>
        <div className="vc-card-inner">
          <div className="vc-status-bar">
            <div className="vc-status-badge">
              <span className="vc-status-dot"></span>
              <span className="vc-status-txt">Accepting freelance projects</span>
            </div>

            <div className="vc-fun-btn" onClick={() => setClicks(clicks + 1)} data-cursor>
              {clicks === 0 ? "Do not click" :
                clicks === 1 ? "I said no" :
                  clicks === 2 ? "Seriously?" :
                    clicks === 3 ? "Stop it" :
                      clicks < 10 ? `Clicks: ${clicks}` :
                        "You win."}
            </div>
          </div>

          <div className="vc-bento-grid">
            <div className="vc-bento-qr" data-cursor>
              <img src="/qr.png" alt="QR Code" className="vc-qr" />
            </div>

            <div className="vc-bento-main">
              <div className="vc-status-carousel">
                <div className="vc-carousel-controls">
                  <button onClick={prevStatus} aria-label="Previous Status" className="vc-carousel-btn" data-cursor>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                  </button>
                  <span className="vc-curr-label">{statuses[statusIndex].label}</span>
                  <button onClick={nextStatus} aria-label="Next Status" className="vc-carousel-btn" data-cursor>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>
                </div>

                <div className="vc-curr-item" data-cursor key={statusIndex}>
                  <div className="vc-mini-marquee">
                    <div className="vc-mini-marquee-inner" style={{ animationDuration: statuses[statusIndex].duration }}>
                      <span className="vc-curr-val">{statuses[statusIndex].value}</span>
                      <span className="vc-curr-val">{statuses[statusIndex].value}</span>
                      <span className="vc-curr-val">{statuses[statusIndex].value}</span>
                      <span className="vc-curr-val">{statuses[statusIndex].value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

import FadeIn from './FadeIn'
import { siteConfig } from '../data/content'
import './Hero.css'
import heroBg from '../assets/background.jpg'

export default function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="wrap">
        <div className="hero-grid">
          <FadeIn>
            <span className="hero-tag">Feb 5–7, 2027 · IIT Hyderabad</span>
            <h1>
              <span className="cyan">Seeing</span> the<br />
              Elements of <span className="gold">Design</span>
            </h1>
            <p className="hero-desc">
              A biennial platform uniting educators, researchers, and students
              to reimagine design pedagogy in India and beyond — hosted by the
              Department of Design, IIT Hyderabad.
            </p>
            <div className="hero-meta">
              <div className="meta-item">
                <span className="meta-label">When</span>
                <span className="meta-value">{siteConfig.dates}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Where</span>
                <span className="meta-value">{siteConfig.venue}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Edition</span>
                <span className="meta-value">{siteConfig.edition}</span>
              </div>
            </div>
            <div className="hero-btns">
              <a href="#dates" className="btn btn-gold">Important Dates →</a>
              <a href="#sponsors" className="btn btn-outline">Become a Sponsor</a>
            </div>
          </FadeIn>

          <FadeIn className="hero-lockup">
            <div className="lockup-stack">
              <span className="lockup-line"><span className="initial">D</span><span className="rest">ESIGN</span></span>
              <span className="lockup-line"><span className="initial">E</span><span className="rest">DUCATION</span></span>
              <span className="lockup-line"><span className="initial">S</span><span className="rest">YMPOSIUM</span></span>
              <div className="lockup-bottom">
                <span className="ed-text">ED</span>
                <span className="ed-num">26</span>
              </div>
            </div>
            <div className="lockup-subtitle">Seeing the Elements of Design</div>
            <div className="lockup-bar" />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

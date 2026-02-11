import { siteConfig } from '../data/content'
import './Footer.css'

export default function Footer() {
  return (
    <>
      {/* CTA Banner */}
      <div className="cta" id="contact">
        <div className="wrap">
          <h2>Ready to Shape the Future<br />of Design Education?</h2>
          <p>
            Join us at IIT Hyderabad for three days of keynotes, discussions,
            workshops, and connections.
          </p>
          <div className="cta-btns">
            <a href={`mailto:${siteConfig.email}`} className="btn btn-gold">Get in Touch →</a>
            <a href="#sponsors" className="btn btn-white-outline">Sponsorship Details</a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                <span className="f-d">D</span>
                <span className="f-es">ES</span>
                &nbsp;
                <span className="f-ed">ED</span>
                <span className="f-num">26</span>
              </div>
              <p className="footer-text">
                Design Education Symposium — Seeing the Elements of Design.
                Hosted by the Department of Design, Indian Institute of Technology Hyderabad.
              </p>
            </div>
            <div>
              <div className="footer-heading">Quick Links</div>
              <ul className="footer-links">
                <li><a href="#about">About</a></li>
                <li><a href="#themes">Call for Papers</a></li>
                <li><a href="#dates">Important Dates</a></li>
                <li><a href="#sponsors">Sponsorship</a></li>
                <li><a href="#collaborate">Collaborate</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-heading">Contact</div>
              <ul className="footer-links">
                <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
                {siteConfig.address.map((line, i) => (
                  <li key={i}><a href="#">{line}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="footer-bar">
            <span>© 2026 Design Education Symposium. All rights reserved.</span>
            <span>Department of Design, IIT Hyderabad</span>
          </div>
        </div>
      </footer>

      {/* Gold strip — matches PDF bottom bar */}
      <div className="gold-strip" />
    </>
  )
}

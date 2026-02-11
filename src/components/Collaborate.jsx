import FadeIn from './FadeIn'
import { collabItems } from '../data/content'
import './Collaborate.css'

export default function Collaborate() {
  return (
    <section id="collaborate">
      <div className="wrap">
        <FadeIn>
          <p className="sec-label">Collaboration Opportunities</p>
          <h2 className="sec-title">Partner With Us</h2>
          <p className="sec-desc">
            Additional events running parallel during the conference.
            Expand the horizons of designers everywhere.
          </p>
        </FadeIn>
        <div className="collab-grid">
          {collabItems.map((item, i) => (
            <FadeIn key={i} className="collab-card">
              <span>{item.icon}</span>
              {item.label}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

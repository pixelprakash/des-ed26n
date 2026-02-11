import FadeIn from './FadeIn'
import { formatItems } from '../data/content'
import './Format.css'

export default function Format() {
  return (
    <section id="format">
      <div className="wrap">
        <FadeIn>
          <p className="sec-label">Conference Format</p>
          <h2 className="sec-title">How the Symposium<br />is Structured</h2>
          <p className="sec-desc">
            Interactive and participatory discussions between design academicians,
            researchers, students, enthusiasts, and practitioners.
          </p>
        </FadeIn>
        <div className="format-grid">
          {formatItems.map((item, i) => (
            <FadeIn key={i} className="fmt-card">
              <div className="fmt-icon">{item.icon}</div>
              <div className="fmt-name">{item.name}</div>
              <p className="fmt-desc">{item.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

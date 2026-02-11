import FadeIn from './FadeIn'
import { audience } from '../data/content'
import './Audience.css'

export default function Audience() {
  return (
    <section id="audience">
      <div className="wrap">
        <FadeIn>
          <p className="sec-label">Who Should Attend</p>
          <h2 className="sec-title">Be Part of the Ecosystem</h2>
          <p className="sec-desc">
            The conference provides a platform for diverse stakeholders in design
            education to participate, share, and shape the future together.
          </p>
          <div className="audience-pills">
            {audience.map((item, i) => (
              <span className="pill" key={i}>{item}</span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

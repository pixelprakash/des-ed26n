import FadeIn from './FadeIn'
import { sponsorTiers } from '../data/content'
import './Sponsors.css'

export default function Sponsors() {
  return (
    <section id="sponsors">
      <div className="wrap">
        <FadeIn>
          <p className="sec-label">Sponsorship</p>
          <h2 className="sec-title">Sponsor Tiers &amp; Benefits</h2>
          <p className="sec-desc">
            Support the future of design education and gain visibility among
            India's top design educators, researchers, and students.
          </p>
        </FadeIn>
        <div className="tiers">
          {sponsorTiers.map((t, i) => (
            <FadeIn key={i} className={`tier ${t.tier}-tier`}>
              <span className="tier-name">{t.name}</span>
              <div className="tier-price">{t.price}</div>
              <ul className="tier-list">
                {t.benefits.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
        <p className="tier-footnote">
          *Complimentary paper slots provided after being approved for selection by reviewers.
        </p>
      </div>
    </section>
  )
}

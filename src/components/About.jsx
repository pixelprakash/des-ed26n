import FadeIn from './FadeIn'
import { aboutText, stats, timeline } from '../data/content'
import './About.css'

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">
          <FadeIn>
            <p className="sec-label">About the Conference</p>
            <h2 className="sec-title">A Legacy of Growth<br />&amp; Innovation</h2>
            <div className="about-text">
              {aboutText.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
            <div className="stats-row">
              {stats.map((s, i) => (
                <div className="stat-box" key={i}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-text">{s.text}</div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn>
            <p className="sec-label">Past Editions</p>
            <h3 className="tl-heading">Timeline</h3>
            <div className="timeline">
              {timeline.map((item, i) => (
                <div className="tl-item" key={i}>
                  <div className="tl-year">{item.year}</div>
                  <div className="tl-title">{item.title}</div>
                  <div className="tl-venue">{item.venue}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

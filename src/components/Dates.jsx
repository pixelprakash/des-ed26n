import FadeIn from './FadeIn'
import { importantDates } from '../data/content'
import './Dates.css'

export default function Dates() {
  return (
    <section id="dates">
      <div className="wrap">
        <FadeIn>
          <p className="sec-label">Important Dates</p>
          <h2 className="sec-title">Mark Your Calendar</h2>
          <p className="sec-desc">Key deadlines for submissions, reviews, and the conference.</p>
        </FadeIn>
        <div className="dates-grid">
          {importantDates.map((d, i) => (
            <FadeIn key={i} className={`date-card${d.type ? ` ${d.type}` : ''}`}>
              <div className="date-val">{d.date}</div>
              <div className="date-text">{d.text}</div>
              {d.type === 'highlight' && <span className="date-badge">Upcoming</span>}
              {d.type === 'conf' && <span className="date-badge">Conference Days</span>}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

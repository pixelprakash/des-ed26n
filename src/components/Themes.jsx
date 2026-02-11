import FadeIn from './FadeIn'
import { tracks } from '../data/content'
import './Themes.css'

export default function Themes() {
  return (
    <section id="themes">
      <div className="wrap">
        <FadeIn>
          <p className="sec-label">Call for Papers</p>
          <h2 className="sec-title">Conference Themes</h2>
          <p className="sec-desc">
            The conference invites papers in the areas of Design pedagogy from the
            perspectives of technology, culture, and heritage. We welcome proposals
            for paper presentations, workshops, interactive sessions, and posters.
          </p>
        </FadeIn>
        <div className="tracks">
          {tracks.map((track, i) => (
            <FadeIn key={i} className={`track track-${track.color}`}>
              <div className="track-label">{track.label}</div>
              <div className="track-title">{track.title}</div>
              <ul className="track-list">
                {track.topics.map((topic, j) => (
                  <li key={j}>{topic}</li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

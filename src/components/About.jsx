import portrait from '../assets/dante-retrato.webp'
import { about } from '../data/content'
import Panel from './Panel'
import SectionHead from './SectionHead'



export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="shell">
        <SectionHead index={about.index} title={about.title} meta={about.meta} />

        <div className="about__grid">
          <Panel
            command={about.profile.command}
            id={about.profile.id}
            className="panel--profile"
            data-reveal
          >
            <div className="profile">
              <div>
                <h3 className="panel__heading">{about.profile.heading}</h3>
                <p className="panel__text">{about.profile.body}</p>
              </div>

              <figure className="profile__portrait">
                <img src={portrait} alt={about.profile.imageAlt} width="750" height="900" loading="lazy" />
                <figcaption>{about.profile.imageCaption}</figcaption>
              </figure>
            </div>
          </Panel>

          <Panel
            command={about.education.command}
            id={about.education.id}
            className="panel--education"
            data-reveal
            style={{ '--delay': '80ms' }}
          >
            <h3 className="panel__heading">{about.education.heading}</h3>
            <ul className="education">
              {about.education.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </section>
  )
}

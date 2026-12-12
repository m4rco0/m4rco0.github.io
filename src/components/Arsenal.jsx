import { arsenal } from '../data/content'
import Panel from './Panel'
import SectionHead from './SectionHead'
import TechIcon from './TechIcon'

export default function Arsenal() {
  return (
    <section id="arsenal" className="section">
      <div className="shell">
        <SectionHead index={arsenal.index} title={arsenal.title} meta={arsenal.meta} />

        <div className="arsenal__grid">
          <Panel
            command={arsenal.technologies.command}
            id={arsenal.technologies.id}
            className="panel--tech"
            data-reveal
          >
            <ul className="tech__grid">
              {arsenal.technologies.items.map((tech) => (
                <li className="tech" key={tech.name}>
                  <TechIcon name={tech.icon} />
                  <span>{tech.name}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            command={arsenal.interests.command}
            id={arsenal.interests.id}
            className="panel--interests"
            data-reveal
            style={{ '--delay': '80ms' }}
          >
            <h3 className="panel__heading">{arsenal.interests.heading}</h3>
            <ul className="interests">
              {arsenal.interests.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="interests__prompt" aria-hidden="true">
              <span>&gt;</span> <span className="blink">_</span>
            </p>
          </Panel>
        </div>
      </div>
    </section>
  )
}

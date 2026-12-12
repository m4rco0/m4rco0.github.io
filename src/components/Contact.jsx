import { contact, site } from '../data/content'
import Panel from './Panel'
import SectionHead from './SectionHead'

export default function Contact() {
  return (
    <section id="contato" className="section">
      <div className="shell">
        <SectionHead index={contact.index} title={contact.title} meta={contact.meta} />

        <Panel command={contact.command} id={contact.id} className="panel--contact" data-reveal>
          <div className="contact">
            <div>
              <h3 className="contact__heading">{contact.heading}</h3>
              <p className="contact__text">{contact.text}</p>
            </div>

            <a
              className="contact__link"
              href={`mailto:${site.email}`}
              aria-label={`Enviar e-mail para ${site.brand} (${site.email})`}
            >
              [ {site.brand} ]
            </a>
          </div>
        </Panel>
      </div>
    </section>
  )
}

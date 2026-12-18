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
            <div className="contact__intro">
              <div>
                <h3 className="contact__heading">{contact.heading}</h3>
                <p className="contact__text">{contact.text}</p>
              </div>

              <a
                className="contact__link"
                href={`mailto:${site.email}`}
                aria-label={`Enviar e-mail para ${site.brand} (${site.email})`}
              >
                [ e-mail ]
              </a>
            </div>

            <div className="contact__group">
              <h4 className="contact__group-title">CTFs / Plataformas</h4>
              <ul className="contact__profiles" aria-label="Perfis em plataformas de CTF">
                {contact.ctfPlatforms.map((profile) => (
                  <li key={profile.name}>
                    <a href={profile.href} target="_blank" rel="noopener noreferrer">
                      <span className="contact__profile-main">
                        {profile.logo ? (
                          <img
                            className="contact__logo"
                            src={profile.logo}
                            alt=""
                            aria-hidden="true"
                            width="32"
                            height="32"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : null}
                        {profile.name}
                      </span>
                      <span className="contact__external" aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact__group">
              <h4 className="contact__group-title">Redes sociais</h4>
              <ul className="contact__profiles" aria-label="Perfis em redes sociais">
                {contact.socialProfiles.map((profile) => (
                  <li key={profile.name}>
                    <a href={profile.href} target="_blank" rel="noopener noreferrer">
                      <span className="contact__profile-main">
                        {profile.logo ? (
                          <img
                            className="contact__logo"
                            src={profile.logo}
                            alt=""
                            aria-hidden="true"
                            width="32"
                            height="32"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : null}
                        {profile.name}
                      </span>
                      <span className="contact__external" aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>
      </div>
    </section>
  )
}

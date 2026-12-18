import { useState } from 'react'
import { projects, projectsMeta } from '../data/content'
import writeupManifest from '../data/writeups.generated.json'
import tryhackmeLogo from '../assets/tech/Tryhackme-.svg'
import hacktheboxLogo from '../assets/tech/hack-the-box.svg'
import picoctfLogo from '../assets/tech/picoctf.svg'
import Panel from './Panel'
import ProjectPreview from './ProjectPreview'
import SectionHead from './SectionHead'
import WriteupModal from './WriteupModal'

const PLATFORM_LOGOS = {
  tryhackme: tryhackmeLogo,
  hackthebox: hacktheboxLogo,
  picoctf: picoctfLogo,
}

const PLATFORM_DOMAINS = {
  tryhackme: 'tryhackme.com',
  hackthebox: 'hackthebox.com',
  picoctf: 'picoctf.org',
  vulnhub: 'vulnhub.com',
}

function platformLogo(platform = '') {
  const key = platform.toLowerCase().replace(/[^a-z0-9]/g, '')
  if (PLATFORM_LOGOS[key]) return PLATFORM_LOGOS[key]
  const domain = PLATFORM_DOMAINS[key]
  return domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=64` : null
}

export default function Projects() {
  const [activeWriteup, setActiveWriteup] = useState(null)
  const { items: writeups } = writeupManifest

  return (
    <section id="projetos" className="section">
      <div className="shell">
        <SectionHead index="02" title="Projetos" meta={projectsMeta} />

        <div className="projects__grid">
          {projects.map((project, index) => (
            <Panel
              key={project.id}
              command={project.command}
              id={project.archive}
              className="project"
              data-reveal
              style={{ '--delay': `${index * 90}ms` }}
            >
              <div className="project__body">
                <ProjectPreview type={project.preview} />

                <div className="project__info">
                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__desc">{project.description}</p>
                  <p className="project__stack">{project.stack.join(' / ')}</p>
                  <a
                    className="project__link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.title} — abrir repositório no GitHub`}
                  >
                    [ GitHub ]
                  </a>
                </div>
              </div>

              <p className="project__foot">{project.figure}</p>
            </Panel>
          ))}
        </div>

        <Panel
          command="ls write-ups/"
          id="02.C"
          className="panel--writeups"
          data-reveal
          style={{ '--delay': '180ms' }}
        >
          <div className="writeups">
            <div className="writeups__intro">
              <h3 className="writeups__title">Write-ups</h3>
              <p className="writeups__text">
                CTFs e labs documentados no repositório, renderizados em markdown
                direto da fonte.
              </p>
              <a
                className="writeups__repo"
                href={`https://github.com/${writeupManifest.repo}`}
                target="_blank"
                rel="noreferrer noopener"
              >
                [ repositório ]
              </a>
            </div>

            {writeups.length ? (
              <ul className="writeups__list">
                {writeups.map((writeup, index) => (
                  <li key={writeup.slug}>
                    <button
                      type="button"
                      className="writeup-item"
                      onClick={() => setActiveWriteup(writeup)}
                      aria-label={`Abrir write-up ${writeup.title}`}
                    >
                      <span className="writeup-item__no">
                        {String(index + 1).padStart(2, '0')} /
                      </span>
                      <span className="writeup-item__title">{writeup.title}</span>
                      <span className="writeup-item__meta">
                        {platformLogo(writeup.platform) ? (
                          <img
                            className="writeup-item__logo"
                            src={platformLogo(writeup.platform)}
                            alt=""
                            aria-hidden="true"
                            width="16"
                            height="16"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : null}
                        <span className="writeup-item__platform">{writeup.platform}</span>
                        {writeup.difficulty ? ` / ${writeup.difficulty}` : ''}
                      </span>
                      <span className="writeup-item__arrow" aria-hidden="true">
                        -&gt;
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="writeups__empty">
                Nenhum write-up em markdown encontrado. Rode{' '}
                <code>npm run writeups:sync</code>.
              </p>
            )}
          </div>
        </Panel>
      </div>

      <WriteupModal
        writeup={activeWriteup}
        onClose={() => setActiveWriteup(null)}
      />
    </section>
  )
}

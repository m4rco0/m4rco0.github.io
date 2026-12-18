import { useEffect, useRef, useState } from 'react'
import Markdown from './Markdown'
import tryhackmeLogo from '../assets/tech/Tryhackme-.svg'
import hacktheboxLogo from '../assets/tech/hack-the-box.svg'
import picoctfLogo from '../assets/tech/picoctf.svg'

const cache = new Map()
const TITLE_ID = 'writeup-title'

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

export default function WriteupModal({ writeup, onClose }) {
  const dialogRef = useRef(null)
  const [result, setResult] = useState(null)

  // Estado derivado: usa o cache ou o resultado já buscado para o write-up atual.
  const cached = writeup ? cache.get(writeup.path) : null
  const current =
    writeup && result?.path === writeup.path
      ? result
      : cached
        ? { path: writeup.path, status: 'ready', text: cached }
        : null
  const status = !writeup ? 'idle' : (current?.status ?? 'loading')
  const error = current?.error ?? null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (writeup) {
      if (!dialog.open) dialog.showModal()
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      return () => {
        document.body.style.overflow = previousOverflow
      }
    }

    if (dialog.open) dialog.close()
    return undefined
  }, [writeup])

  useEffect(() => {
    if (!writeup) return undefined
    if (cache.has(writeup.path)) return undefined

    const controller = new AbortController()

    fetch(writeup.url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.text()
      })
      .then((text) => {
        cache.set(writeup.path, text)
        setResult({ path: writeup.path, status: 'ready', text })
      })
      .catch((fetchError) => {
        if (fetchError.name === 'AbortError') return
        setResult({
          path: writeup.path,
          status: 'error',
          error: fetchError.message,
        })
      })

    return () => controller.abort()
  }, [writeup])

  return (
    <dialog
      ref={dialogRef}
      className="writeup-modal"
      aria-labelledby={writeup ? TITLE_ID : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {writeup ? (
        <article className="writeup">
          <header className="writeup__bar">
            <span className="writeup__cmd">&gt; cat {writeup.path}</span>
            <button type="button" className="writeup__close" onClick={onClose}>
              [ fechar ]
            </button>
          </header>

          <div className="writeup__head">
            <p className="writeup__meta">
              {platformLogo(writeup.platform) ? (
                <img
                  className="writeup__logo"
                  src={platformLogo(writeup.platform)}
                  alt=""
                  aria-hidden="true"
                  width="18"
                  height="18"
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
              <span className="writeup__platform">{writeup.platform}</span>
              {writeup.difficulty ? ` / ${writeup.difficulty}` : ''}
              <span> / markdown</span>
            </p>
            <h2 id={TITLE_ID}>{writeup.title}</h2>
          </div>

          <div className="writeup__body">
            {status === 'loading' ? (
              <p className="writeup__status">
                &gt; carregando write-up <span className="blink">_</span>
              </p>
            ) : null}

            {status === 'error' ? (
              <p className="writeup__status writeup__status--error">
                &gt; não foi possível carregar o arquivo ({error}).{' '}
                <a href={writeup.repoUrl} target="_blank" rel="noreferrer noopener">
                  Abrir no GitHub.
                </a>
              </p>
            ) : null}

            {status === 'ready' ? (
              <Markdown dir={writeup.dir}>{current.text}</Markdown>
            ) : null}
          </div>

          <footer className="writeup__foot">
            <span>Fonte: github.com/m4rco0/write-ups</span>
            <a href={writeup.repoUrl} target="_blank" rel="noreferrer noopener">
              [ Ver no GitHub ]
            </a>
          </footer>
        </article>
      ) : null}
    </dialog>
  )
}

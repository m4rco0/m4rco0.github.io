import { useEffect, useRef, useState } from 'react'
import Markdown from './Markdown'

const cache = new Map()
const TITLE_ID = 'writeup-title'

export default function WriteupModal({ writeup, onClose }) {
  const dialogRef = useRef(null)
  const [state, setState] = useState({ status: 'idle', text: '', error: null })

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

    const cached = cache.get(writeup.path)
    if (cached) {
      setState({ status: 'ready', text: cached, error: null })
      return undefined
    }

    const controller = new AbortController()
    setState({ status: 'loading', text: '', error: null })

    fetch(writeup.url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.text()
      })
      .then((text) => {
        cache.set(writeup.path, text)
        setState({ status: 'ready', text, error: null })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ status: 'error', text: '', error: error.message })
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
              {writeup.platform}
              {writeup.difficulty ? ` / ${writeup.difficulty}` : ''}
              <span> / markdown</span>
            </p>
            <h2 id={TITLE_ID}>{writeup.title}</h2>
          </div>

          <div className="writeup__body">
            {state.status === 'loading' ? (
              <p className="writeup__status">
                &gt; carregando write-up <span className="blink">_</span>
              </p>
            ) : null}

            {state.status === 'error' ? (
              <p className="writeup__status writeup__status--error">
                &gt; não foi possível carregar o arquivo ({state.error}).{' '}
                <a href={writeup.repoUrl} target="_blank" rel="noreferrer noopener">
                  Abrir no GitHub.
                </a>
              </p>
            ) : null}

            {state.status === 'ready' ? (
              <Markdown dir={writeup.dir}>{state.text}</Markdown>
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

import { useCallback, useEffect, useRef, useState } from 'react'
import { navLinks, site } from '../data/content'

const MOBILE_BREAKPOINT = 900

function Arrow() {
  return (
    <span className="nav__arrow" aria-hidden="true">
      &lt;--
    </span>
  )
}

function ArrowEnd() {
  return (
    <span className="nav__arrow" aria-hidden="true">
      --&gt;
    </span>
  )
}

export default function Header() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const ids = navLinks.map((link) => link.id)
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.32
      let current = ids[0]

      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = id
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
        current = ids[ids.length - 1]
      }

      setActive(current)
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    const focusTarget = panelRef.current?.querySelector('a')
    focusTarget?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setOpen(false)
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const goTo = useCallback(
    (event, id) => {
      event.preventDefault()
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior = reduced ? 'auto' : 'smooth'

      setOpen(false)
      setActive(id)
      window.history.replaceState(null, '', `#${id}`)

      if (id === 'home') {
        window.scrollTo({ top: 0, behavior })
        return
      }

      const target = document.getElementById(id)
      target?.scrollIntoView({ behavior, block: 'start' })
    },
    [],
  )

  const onMenuClick = () => {
    setOpen((value) => {
      if (value) menuButtonRef.current?.focus()
      return !value
    })
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar__inner">
          <div className="topbar__meta">
            <a className="brand" href="#home" onClick={(event) => goTo(event, 'home')}>
              {site.brand}
              <span> / {site.brandSuffix}</span>
            </a>

            <p className="topbar__section">
              {site.tagline}
              <span> / {site.volume}</span>
            </p>

            <button
              ref={menuButtonRef}
              type="button"
              className={`menu-btn${open ? ' is-open' : ''}`}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={onMenuClick}
            >
              <span className="menu-btn__bars" aria-hidden="true">
                <i />
                <i />
              </span>
              {open ? 'Fechar' : 'Menu'}
            </button>
          </div>

          <nav className="nav" aria-label="Seções do portfólio">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? 'is-active' : undefined}
                aria-current={active === link.id ? 'location' : undefined}
                onClick={(event) => goTo(event, link.id)}
              >
                <Arrow />
                <span>{link.label}</span>
                <ArrowEnd />
              </a>
            ))}
          </nav>
        </div>
      </header>

      {open ? (
        <div className="menu" id="menu-mobile" ref={panelRef}>
          <p className="menu__eyebrow">Navegar / Vol. 01</p>
          <nav className="menu__links" aria-label="Seções do portfólio">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? 'is-active' : undefined}
                aria-current={active === link.id ? 'location' : undefined}
                onClick={(event) => goTo(event, link.id)}
              >
                <span className="menu__index">0{index + 1} /</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="menu__foot">
            <span>{site.brand} / {site.brandSuffix}</span>
            <span>{site.status}</span>
          </div>
        </div>
      ) : null}
    </>
  )
}

import { site } from '../data/content'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <span>
          {site.brand} / {site.brandSuffix} de cibersegurança
        </span>
        <span className="site-footer__eof">
          // EOF <i aria-hidden="true" />
        </span>
      </div>
    </footer>
  )
}

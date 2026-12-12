import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const REPO = 'm4rco0/write-ups'
const BRANCH = 'HEAD'
const RAW_ROOT = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`

function withDir(path, dir) {
  return `${dir ? `${dir.replace(/\/$/, '')}/` : ''}${path.replace(/^\.\//, '')}`
}

function resolveImage(src, dir) {
  if (!src) return ''

  try {
    return new URL(withDir(src, dir), RAW_ROOT).href
  } catch {
    return src
  }
}

function resolveLink(href, dir) {
  if (!href) return ''
  if (/^(https?:|mailto:)/i.test(href)) return href
  if (href.startsWith('#')) return href

  try {
    return new URL(withDir(href, dir), `https://github.com/${REPO}/blob/${BRANCH}/`).href
  } catch {
    return href
  }
}

/**
 * Renderiza markdown com caminhos relativos resolvidos para o repositório
 * de write-ups (imagens via raw, links via GitHub).
 */
export default function Markdown({ children, dir = '' }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href, children: content }) {
            const url = resolveLink(href, dir)
            const external = /^https?:/i.test(url)

            return (
              <a
                href={url}
                {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              >
                {content}
              </a>
            )
          },
          img({ src, alt }) {
            return (
              <span className="md__figure">
                <img
                  src={resolveImage(src, dir)}
                  alt={alt ?? ''}
                  loading="lazy"
                  decoding="async"
                />
                {alt ? <span className="md__caption">{alt}</span> : null}
              </span>
            )
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}

# kaskafta / zine — Portfólio

Portfólio pessoal de cibersegurança em formato **zine**: fundo full-bleed, tipografia editorial, labels monoespaçadas, bordas finas e acentos em vermelho-sangue. A identidade visual parte do design *Marco Portfolio* (Figma) e referencia Devil May Cry 3 na arte ASCII, no retrato e na paleta.

## Stack

- React 19 + Vite
- CSS puro, sem framework de UI
- Google Fonts: Cinzel Decorative, Inter, Fira Code e Cormorant Garamond
- Ícones de tecnologia em SVG (Simple Icons)

## Rodando

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Publicando no GitHub Pages

O deploy é feito pelo workflow **`.github/workflows/deploy.yml`**: a cada push na
`main`, o GitHub Actions roda `npm ci`, sincroniza os write-ups, executa
`npm run build` e publica o conteúdo de `dist`.

No repositório, abra **Settings → Pages** e defina **Source** como
**GitHub Actions**. O site fica em <https://m4rco0.github.io/> e o `base` do Vite
é `/` (sobrescreva com `BASE_PATH` se precisar publicar em uma subpasta).

> Não use **Deploy from a branch** apontando para a `main`: o Pages serviria o
> `index.html` do código-fonte, com `/src/main.jsx` e `%BASE_URL%` sem processar,
> resultando em tela branca.

Alternativa manual (branch `gh-pages`):

```bash
npm run deploy
```

Depois configure **Settings → Pages** para publicar a branch `gh-pages`, pasta
`/(root)`.

## Seções

A página é única e rolável, com navegação fixa que troca a seção visível via scroll suave:

| Seção    | Conteúdo                                                        |
| -------- | --------------------------------------------------------------- |
| Home     | apresentação, rank "Iniciante" e painel de arte ASCII            |
| Sobre    | perfil, retrato e formação acadêmica                             |
| Projetos | Simple Scan e Rebellion, com capturas reais dos projetos         |
| Arsenal  | tecnologias (Python, Go, Docker, Flask, Linux, Insomnia) e interesses |
| Contato  | chamada final e link de e-mail                                   |

## Personalizando o conteúdo

Tudo fica em **`src/data/content.js`**:

| Export            | O que controla                                              |
| ----------------- | ----------------------------------------------------------- |
| `site`            | marca, volume, nome, cargo, status, assinatura, e-mail e GitHub |
| `navLinks`        | itens do menu e IDs das seções                              |
| `hero`            | eyebrow, rank, legendas e numeração da arte                 |
| `about`           | perfil, texto, legenda do retrato e formação                |
| `projects`        | cards de projeto, stack, links e tipo de prévia             |
| `projectsMeta`    | meta label da seção de projetos                             |
| `arsenal`         | tecnologias e áreas de interesse                            |
| `contact`         | textos da chamada final                                     |

Para adicionar um projeto, inclua um objeto em `projects` com `preview: 'scan'` ou `preview: 'rebellion'`. As prévias e legendas ficam em `src/components/ProjectPreview.jsx`.

## Write-ups

A seção de projetos lista os write-ups em markdown do repositório
[`m4rco0/write-ups`](https://github.com/m4rco0/write-ups). O manifesto é gerado
a partir da API do GitHub:

```bash
npm run writeups:sync
```

O resultado fica em `src/data/writeups.generated.json` (arquivo versionado). Em
runtime, o markdown é buscado direto de `raw.githubusercontent.com` e renderizado
com `react-markdown` + `remark-gfm` em um `<dialog>`; imagens e links relativos
são resolvidos para o repositório. O build do CI também roda o sync — se a API
falhar, o manifesto existente é mantido.

## Assets

- `src/assets/fundo-zine.webp` — fundo full-screen otimizado (gerado a partir de `Fundo-dmc.jpeg`).
- `src/assets/dante-retrato.webp` — retrato da seção Sobre.
- `src/assets/projects/simple-scan.png` — captura real do terminal do Simple Scan.
- `src/assets/projects/rebellion-banner.webp` — banner otimizado do Rebellion (o `.jpeg` original fica como fonte).
- `src/assets/tech/*.svg` — ícones das tecnologias.
- Os arquivos originais (`Fundo-dmc.jpeg`, `ab9394012bd16f6ffadcb1e51d1196e5.jpg`, `dante-perfil.txt` e `rebellion-banner.jpeg`) ficam no repositório como fonte, mas não entram no bundle.

## Tema e identidade

- Tokens de cor, fontes, espaçamento e reset: `src/index.css`.
- Layout e componentes: `src/styles/app.css`.
- Cursor customizado: `src/styles/cursor.css`. Temas disponíveis via `document.documentElement.dataset.cursor = "dante" | "vergil" | "lady"`.
- O fundo é fixo, centralizado e usa `background-size: cover`, com overlay escuro e grão para manter a legibilidade.
- Nomes e referências a Devil May Cry são homenagens sem afiliação com a Capcom.

## Estrutura

```
.github/workflows/    deploy do Pages
scripts/              sync dos write-ups
public/               favicon e robots.txt
src/
  assets/             fundo, retrato, capturas dos projetos e ícones
  components/         Header, Hero, About, Projects, Arsenal, Contact, Footer e peças de UI
  data/content.js     todo o conteúdo editável
  data/writeups.generated.json  manifesto gerado pelo sync
  lib/useReveal.js    revelação progressiva no scroll
  styles/             app.css e cursor.css
  index.css           tokens, reset e utilitários
  App.jsx             composição das seções
```

## Acessibilidade e performance

- Skip link, foco visível, navegação por teclado e `aria-current` no item ativo.
- Menu mobile com fechamento por `Esc`, bloqueio de scroll e foco no primeiro link.
- `prefers-reduced-motion` desliga scroll suave, revelações e animações.
- Fallback: se `IntersectionObserver` não existir, todo o conteúdo aparece imediatamente.
- Imagens com dimensões declaradas, `loading="lazy"` e formatos WebP otimizados.
- `npm run lint` e `npm run build` passando.

#!/usr/bin/env node
// Gera o manifesto de write-ups a partir do repositório público.
// Uso: npm run writeups:sync
//
// O manifesto fica em src/data/writeups.generated.json e é usado pela seção
// de projetos. Se a rede falhar, o manifesto existente é preservado.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = 'm4rco0/write-ups'
const BRANCH = 'HEAD'
const OUTPUT = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'src',
  'data',
  'writeups.generated.json',
)

const PLATFORM_NAMES = {
  tryhackme: 'TryHackMe',
  hackthebox: 'HackTheBox',
  picoctf: 'picoCTF',
  vulnhub: 'VulnHub',
}

const DIFFICULTY_ORDER = { easy: 0, medium: 1, hard: 2, insane: 3 }

function platformName(folder) {
  return PLATFORM_NAMES[folder.toLowerCase()] ?? folder
}

function titleFrom(path) {
  const segments = path.split('/')
  const file = segments.pop()
  const base = file.replace(/\.md$/i, '')
  const parent = segments.at(-1) ?? ''
  const raw = /^(solution|writeup|write-up|readme|index)$/i.test(base) ? parent : base

  return raw
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase())
}

function toWriteup(blob) {
  const segments = blob.path.split('/')
  const platformFolder = segments[0]
  const difficultyFolder = segments[1]
  const file = segments.at(-1) ?? ''

  if (segments.length < 2) return null
  if (!/\.md$/i.test(file)) return null
  if (/^(readme|index)$/i.test(file.replace(/\.md$/i, ''))) return null
  // Evita o índice da plataforma (ex.: picoCTF/picoCTF.md).
  if (file.replace(/\.md$/i, '').toLowerCase() === platformFolder.toLowerCase()) return null

  const dir = segments.slice(0, -1).join('/')
  const difficulty = /^(easy|medium|hard|insane)$/i.test(difficultyFolder)
    ? difficultyFolder.toLowerCase()
    : null

  return {
    slug: blob.path
      .replace(/\.md$/i, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, ''),
    title: titleFrom(blob.path),
    platform: platformName(platformFolder),
    difficulty,
    path: blob.path,
    dir,
    size: blob.size ?? null,
    url: `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${blob.path}`,
    repoUrl: `https://github.com/${REPO}/blob/${BRANCH}/${blob.path}`,
  }
}

function sortWriteups(a, b) {
  const platform = a.platform.localeCompare(b.platform)
  if (platform !== 0) return platform

  const difficulty =
    (DIFFICULTY_ORDER[a.difficulty] ?? 9) - (DIFFICULTY_ORDER[b.difficulty] ?? 9)
  if (difficulty !== 0) return difficulty

  return a.title.localeCompare(b.title)
}

async function readExisting() {
  try {
    return JSON.parse(await readFile(OUTPUT, 'utf8'))
  } catch {
    return null
  }
}

async function main() {
  const endpoint = `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'kaskafta-portfolio',
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      signal: AbortSignal.timeout(20000),
    })

    if (!response.ok) {
      throw new Error(`GitHub API respondeu ${response.status}`)
    }

    const data = await response.json()
    const writeups = (data.tree ?? [])
      .filter((entry) => entry.type === 'blob')
      .map(toWriteup)
      .filter(Boolean)
      .sort(sortWriteups)

    const manifest = { repo: REPO, branch: BRANCH, items: writeups }

    await mkdir(dirname(OUTPUT), { recursive: true })
    await writeFile(OUTPUT, `${JSON.stringify(manifest, null, 2)}\n`)

    console.log(
      `writeups:sync — ${writeups.length} write-up(s) importado(s) de ${REPO}`,
    )
  } catch (error) {
    const existing = await readExisting()

    if (existing) {
      console.warn(
        `writeups:sync — falha ao atualizar (${error.message}). Mantendo o manifesto atual.`,
      )
      return
    }

    console.error(
      `writeups:sync — falha ao atualizar (${error.message}) e nenhum manifesto existente.`,
    )
    process.exitCode = 1
  }
}

await main()

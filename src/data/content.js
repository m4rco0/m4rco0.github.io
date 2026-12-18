import tryhackmeLogo from '../assets/tech/Tryhackme-.svg'
import cylabsLogo from '../assets/tech/cylab_shield.svg'
import hacktheboxLogo from '../assets/tech/hack-the-box.svg'
import linkedinLogo from '../assets/tech/linkedin.svg'
import githubLogo from '../assets/tech/github.svg'

// ============================================================
//  CONTEÚDO DO PORTFÓLIO
//  Edite este arquivo para trocar textos, links e projetos.
//  Nenhum componente precisa ser alterado.
// ============================================================

export const site = {
  // O nome grande do hero é exibido em caixa alta via CSS.
  brand: 'kaskafta',
  brandSuffix: 'm4rco0',
  tagline: 'Portfólio de Cibersegurança',
  volume: 'Vol. 01',
  name: 'Marco',
  role: 'Dev & cibersegurança',
  subtitle: 'Redes de computadores, back-end e segurança.',
  status: 'Perfil / Em formação',
  signOff: 'xD',
  email: 'kaskafta@proton.me',
  github: 'https://github.com/m4rco0',
  location: 'Brasil',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'arsenal', label: 'Arsenal / Skills' },
  { id: 'contato', label: 'Contato' },
]

export const hero = {
  eyebrow: '// Portfólio pessoal de cibersegurança',
  rank: 'Iniciante',
  figure: 'Fig. 01',
  figureNumber: '+ 01',
  artCaption: 'Dante / Arte ASCII',
  artBrand: 'DMC',
}

export const about = {
  index: '01',
  title: 'Sobre',
  meta: 'Perfil / Formação',
  profile: {
    command: 'cat perfil.txt',
    id: '01.A',
    heading: `Oi, eu sou ${site.name}.`,
    body: 'Estudante de Engenharia da Computação, com foco em redes, back-end e segurança. Pratico CTFs em plataformas como TryHackMe, CyLabs e Hack The Box para desenvolver minhas habilidades em segurança.',
    imageCaption: 'Dante / DMC',
    imageAlt: 'Retrato artístico de Dante, de Devil May Cry, em preto, branco e vermelho',
  },
  education: {
    command: 'cat formacao.txt',
    id: '01.B',
    heading: 'Formação acadêmica',
    items: [
      'Téc. em suporte e manutenção / IFS',
      'Engenharia da Computação / UFS',
    ],
  },
}

export const projects = [
  {
    id: 'simple-scan',
    command: 'projeto_01',
    archive: 'Arquivo 01',
    title: 'Simple Scan',
    description:
      'Scan de rede para encontrar vulnerabilidades em um servidor.',
    stack: ['Python', 'Flask', 'Sockets'],
    href: 'https://github.com/m4rco0/simple_scan',
    preview: 'scan',
    figure: 'Fig. 02 / Prévia',
  },
  {
    id: 'rebellion',
    command: 'projeto_02',
    archive: 'Arquivo 02',
    title: 'Rebellion',
    description:
      'Orquestrador de reconhecimento para bug bounty e pentest: enumera DNS, subdomínios, URLs e HTTP, com resultados persistidos em PostgreSQL.',
    stack: ['Recon', 'DNS', 'HTTP', 'PostgreSQL'],
    href: 'https://github.com/m4rco0/Rebellion',
    preview: 'rebellion',
    figure: 'Fig. 03 / Prévia',
  },
]

export const projectsMeta = 'Arquivo / 02 projetos'

export const arsenal = {
  index: '03',
  title: 'Arsenal / Skills',
  meta: 'Experiências / Tecnologias',
  technologies: {
    command: 'ls tecnologias/',
    id: '03.A',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Go', icon: 'go' },
      { name: 'C', icon: 'c' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Flask', icon: 'flask' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Windows', icon: 'windows' },
      { name: 'Insomnia', icon: 'insomnia' },
      { name: 'Nmap', icon: 'nmap' },
      { name: 'Wireshark', icon: 'wireshark' },
      { name: 'Caido', icon: 'caido' },
    ],
  },
  coisas: {
    command: 'ls coisas/',
    id: '03.C',
    items: [
      { name: 'CTF', icon: 'ctf' },
      { name: 'Red Team', icon: 'redteam' },
      { name: 'Blue Team', icon: 'blueteam' },
      { name: 'Pentest', icon: 'pentest' },
      { name: 'Bug Bounty', icon: 'bugbounty' },
    ],

  },
  interests: {
    command: 'cat interesses.txt',
    id: '03.B',
    heading: 'Áreas de interesse',
    items: ['Cibersegurança', 'Redes de computadores', 'Back-end'],
  },
}

export const contact = {
  index: '04',
  title: 'Contato',
  meta: 'Fim da transmissão',
  command: 'contato',
  id: 'Vol. 01 / EOF',
  heading: 'Vamos conversar?',
  text: 'Projetos, cibersegurança e desenvolvimento web.',
  ctfPlatforms: [
    { name: 'TryHackMe', logo: tryhackmeLogo, href: 'https://tryhackme.com/p/M4rco' },
    { name: 'CyLabs', logo: cylabsLogo, href: 'https://learn.cylabacademy.org/users/kaskafta' },
    {
      name: 'Hack The Box',
      logo: hacktheboxLogo,
      href: 'https://profile.hackthebox.com/profile/019dd069-fe36-7346-b92d-2ef7dc23d361',
    },
  ],
  socialProfiles: [
    {
      name: 'LinkedIn',
      logo: linkedinLogo,
      href: 'https://www.linkedin.com/in/marco-ant%C3%B4nio-69931b190/',
    },
    { name: 'GitHub', logo: githubLogo, href: site.github },
  ],
}

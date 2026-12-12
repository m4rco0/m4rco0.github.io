import docker from '../assets/tech/docker.svg'
import flask from '../assets/tech/flask.svg'
import go from '../assets/tech/go.svg'
import insomnia from '../assets/tech/insomnia.svg'
import linux from '../assets/tech/linux.svg'
import python from '../assets/tech/python.svg'
import windows from '../assets/tech/windows.svg'
import nmap from '../assets/tech/nmap.svg'
import caido from '../assets/tech/caido.svg'
import wireshark from '../assets/tech/wireshark.svg'
import c from '../assets/tech/c.svg'
const icons = { docker, flask, go, insomnia, linux, python, windows, nmap, caido, wireshark, c }

export default function TechIcon({ name }) {
  const source = icons[name]
  if (!source) return null

  return <img className="tech__icon" src={source} alt="" width="30" height="30" loading="lazy" aria-hidden="true" />
}

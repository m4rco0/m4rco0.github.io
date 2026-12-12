import About from './components/About'
import Arsenal from './components/Arsenal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import background from './assets/fundo-zine.webp'
import useReveal from './lib/useReveal'
import './styles/app.css'

function App() {
  useReveal()

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      <div
        className="page-bg"
        style={{ backgroundImage: `url("${background}")` }}
        aria-hidden="true"
      />
      <div className="page-grain" aria-hidden="true" />

      <Header />

      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Arsenal />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App

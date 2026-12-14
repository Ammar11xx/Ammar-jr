import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

const App = () => (
  <div className="portfolio">
    <div className="ambient ambient-one" />
    <div className="ambient ambient-two" />

    <Header />

    <main>
      <Hero />
      <About />
      <Skills />
      <Contact />
    </main>

    <Footer />
  </div>
)

export default App
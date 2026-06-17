import Hero from './components/Hero.jsx'
import Fecha from './components/Fecha.jsx'
import Lugar from './components/Lugar.jsx'
import Confirmacion from './components/Confirmacion.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <Hero />
      <section className="details-section" aria-label="Informacion del evento">
        <Fecha />
        <Lugar />
      </section>
      <Confirmacion />
      <Footer />
    </main>
  )
}

export default App

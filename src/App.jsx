import Cabecera from './components/Cabecera'
import Hero from './components/Hero'
import Carta from './components/Carta'
import Historia from './components/Historia'
import Horario from './components/Horario'
import Opiniones from './components/Opiniones'
import Contacto from './components/Contacto'
import Pie from './components/Pie'

export default function App() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Saltar al contenido
      </a>
      <Cabecera />
      <main id="contenido">
        <Hero />
        <Carta />
        <Historia />
        <Horario />
        <Opiniones />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}

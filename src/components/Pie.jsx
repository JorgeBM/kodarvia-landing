import { local } from '../data/contenido'

export default function Pie() {
  return (
    <footer className="bg-cafe-oscuro text-arena">
      <div className="mx-auto max-w-5xl space-y-2 px-4 py-8 text-sm">
        <p className="font-titulo text-lg font-bold text-crema">☕ Café La Esquina</p>
        <p>{local.direccion} · {local.zona}</p>
        <p className="text-arena/80">
          Web de práctica con contenido ficticio. El formulario no envía datos a ningún servidor.
        </p>
      </div>
    </footer>
  )
}

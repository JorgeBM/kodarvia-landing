import { carta } from '../data/contenido'

export default function Carta() {
  return (
    <section id="carta" className="mx-auto max-w-5xl px-4 py-14 md:py-20">
      <h2 className="text-3xl font-bold text-cafe">Nuestra carta</h2>
      <p className="mt-2 max-w-xl text-tostado">
        Una selección de lo que más sale de la barra. Pregunta por las opciones sin gluten y vegetales.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {carta.map((grupo) => (
          <article key={grupo.titulo} className="rounded-2xl border border-cafe/10 bg-white p-5 shadow-sm">
            <h3 className="flex items-center gap-2 text-xl font-bold text-cafe">
              <span aria-hidden="true">{grupo.icono}</span> {grupo.titulo}
            </h3>
            <ul className="mt-4 divide-y divide-cafe/10">
              {grupo.productos.map((p) => (
                <li key={p.nombre} className="flex items-start justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-semibold">{p.nombre}</p>
                    <p className="text-sm text-tostado">{p.detalle}</p>
                  </div>
                  <p className="shrink-0 font-semibold text-terracota-oscuro">{p.precio}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

import { opiniones } from '../data/contenido'

export default function Opiniones() {
  return (
    <section id="opiniones" className="bg-salvia text-white">
      <div className="mx-auto max-w-5xl px-4 py-14 md:py-20">
        <h2 className="text-3xl font-bold">Lo que dice el barrio</h2>
        <p className="mt-2 text-sm text-white/80">Opiniones de ejemplo.</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {opiniones.map((o) => (
            <li key={o.autor} className="rounded-2xl bg-white/10 p-5">
              <figure>
                <blockquote className="leading-relaxed">«{o.texto}»</blockquote>
                <figcaption className="mt-3 text-sm font-semibold text-white/90">— {o.autor}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

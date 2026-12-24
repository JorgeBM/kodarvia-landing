import { horario, local } from '../data/contenido'

export default function Horario() {
  return (
    <section id="horario" className="mx-auto max-w-5xl px-4 py-14 md:py-20">
      <h2 className="text-3xl font-bold text-cafe">Horario y dónde estamos</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-cafe/10 bg-white p-5 shadow-sm">
          <h3 className="text-xl font-bold text-cafe">Horario</h3>
          <dl className="mt-3 divide-y divide-cafe/10">
            {horario.map((h) => (
              <div key={h.dias} className="flex justify-between gap-4 py-3">
                <dt>{h.dias}</dt>
                <dd className="shrink-0 font-semibold">{h.horas}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-cafe/10 bg-white p-5 shadow-sm">
          <h3 className="text-xl font-bold text-cafe">Dónde estamos</h3>
          <address className="mt-3 space-y-2 not-italic">
            <p className="font-semibold">{local.direccion}</p>
            <p className="text-tostado">{local.zona}</p>
            <p>Tel. {local.telefono}</p>
            <p className="break-all">{local.email}</p>
          </address>
          <p className="mt-4 rounded-lg bg-arena px-3 py-2 text-sm text-tostado">
            Dirección y datos de contacto ficticios: es una web de práctica.
          </p>
        </div>
      </div>
    </section>
  )
}

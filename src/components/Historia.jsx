const valores = [
  { icono: '🌱', titulo: 'Tueste local', texto: 'Trabajamos con un tostador de la ciudad y cambiamos de origen cada semana.' },
  { icono: '🥖', titulo: 'Hecho aquí', texto: 'El horno se enciende a las seis. Lo que ves en la vitrina ha salido hoy.' },
  { icono: '🤝', titulo: 'De barrio', texto: 'Compramos la fruta, la leche y el pan a los comercios de la calle.' },
]

export default function Historia() {
  return (
    <section id="historia" className="bg-arena">
      <div className="mx-auto max-w-5xl px-4 py-14 md:py-20">
        <h2 className="text-3xl font-bold text-cafe">Una esquina con historia</h2>
        <p className="mt-4 max-w-2xl leading-relaxed">
          Carmen abrió La Esquina en 1998 con una cafetera de segunda mano y seis mesas. Hoy la llevan sus hijos,
          con el mismo mostrador de mármol y la misma idea: que bajar a por un café sea el mejor rato del día.
        </p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-3">
          {valores.map((v) => (
            <li key={v.titulo} className="rounded-2xl bg-crema p-5">
              <p aria-hidden="true" className="text-3xl">{v.icono}</p>
              <h3 className="mt-2 text-lg font-bold text-cafe">{v.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-tostado">{v.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

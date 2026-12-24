export default function Hero() {
  return (
    <section id="inicio" className="bg-cafe text-crema">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-arena">
            En el barrio desde 1998
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            El café de siempre, en la esquina de siempre.
          </h1>
          <p className="mt-4 max-w-md text-lg text-arena">
            Café de especialidad, bollería hecha cada mañana y una barra donde todavía se saluda por el nombre.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#carta" className="rounded-full bg-terracota px-6 py-3 text-center font-semibold text-white hover:bg-terracota-oscuro">
              Ver la carta
            </a>
            <a href="#contacto" className="rounded-full border border-arena/60 px-6 py-3 text-center font-semibold text-crema hover:bg-crema/10">
              Escríbenos
            </a>
          </div>
        </div>

        <div aria-hidden="true" className="mx-auto flex aspect-square w-full max-w-xs items-center justify-center rounded-full bg-tostado/60 text-[7rem] shadow-inner sm:text-[9rem]">
          ☕
        </div>
      </div>
    </section>
  )
}

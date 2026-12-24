import { useState } from 'react'
import { enlaces } from '../data/contenido'

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-cafe/10 bg-crema/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#inicio" className="flex items-center gap-2 font-titulo text-lg font-bold text-cafe">
          <span aria-hidden="true">☕</span> Café La Esquina
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-6 text-sm font-medium text-cafe">
            {enlaces.map((e) => (
              <li key={e.href}>
                <a href={e.href} className="hover:text-terracota">
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-cafe md:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto(!abierto)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav id="menu-movil" aria-label="Principal móvil" hidden={!abierto} className="border-t border-cafe/10 md:hidden">
        <ul className="mx-auto max-w-5xl px-4 py-2">
          {enlaces.map((e) => (
            <li key={e.href}>
              <a href={e.href} className="block py-3 font-medium text-cafe" onClick={() => setAbierto(false)}>
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

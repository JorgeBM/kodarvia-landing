import { useRef, useState } from 'react'
import {
  MAX_MENSAJE,
  guardarMensaje,
  leerMensajes,
  reiniciarMensajes,
  validarContacto,
} from '../lib/contacto'

const VACIO = { nombre: '', email: '', mensaje: '' }

const campoBase =
  'mt-1 block w-full rounded-lg border bg-white px-3 py-2.5 text-base text-cafe-oscuro placeholder:text-tostado/60'

function Campo({ id, etiqueta, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-cafe">
        {etiqueta}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

// `espera` simula la latencia de un envío real (en ms).
export default function Contacto({ espera = 600 }) {
  const [datos, setDatos] = useState(VACIO)
  const [errores, setErrores] = useState({})
  const [estado, setEstado] = useState('inicial') // inicial | enviando | enviado
  const [mensajes, setMensajes] = useState(leerMensajes)
  const enviando = useRef(false)

  const cambiar = (e) => {
    const { name, value } = e.target
    setDatos((d) => ({ ...d, [name]: value }))
    if (errores[name]) setErrores((err) => ({ ...err, [name]: undefined }))
    if (estado === 'enviado') setEstado('inicial')
  }

  const enviar = async (e) => {
    e.preventDefault()
    if (enviando.current) return

    const nuevos = validarContacto(datos)
    setErrores(nuevos)
    const primero = Object.keys(nuevos)[0]
    if (primero) {
      setEstado('inicial')
      document.getElementById(`contacto-${primero}`)?.focus()
      return
    }

    enviando.current = true
    setEstado('enviando')
    await new Promise((ok) => setTimeout(ok, espera))
    const guardado = guardarMensaje(datos)
    setMensajes((lista) => [guardado, ...lista])
    setDatos(VACIO)
    setEstado('enviado')
    enviando.current = false
  }

  const reiniciar = () => {
    reiniciarMensajes()
    setMensajes([])
    setEstado('inicial')
  }

  const attrs = (campo) => ({
    id: `contacto-${campo}`,
    name: campo,
    value: datos[campo],
    onChange: cambiar,
    'aria-invalid': errores[campo] ? 'true' : 'false',
    'aria-describedby': errores[campo] ? `contacto-${campo}-error` : undefined,
    className: `${campoBase} ${errores[campo] ? 'border-red-600' : 'border-cafe/25'}`,
  })

  return (
    <section id="contacto" className="mx-auto max-w-5xl px-4 py-14 md:py-20">
      <h2 className="text-3xl font-bold text-cafe">Escríbenos</h2>
      <p className="mt-2 max-w-xl text-tostado">
        ¿Un encargo de bollería, una reserva para un grupo o una sugerencia? Cuéntanos.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form onSubmit={enviar} noValidate className="space-y-4 rounded-2xl border border-cafe/10 bg-white p-5 shadow-sm">
          <Campo id="contacto-nombre" etiqueta="Nombre" error={errores.nombre}>
            <input type="text" autoComplete="name" maxLength={80} {...attrs('nombre')} />
          </Campo>

          <Campo id="contacto-email" etiqueta="Email" error={errores.email}>
            <input type="email" autoComplete="email" inputMode="email" placeholder="nombre@correo.com" {...attrs('email')} />
          </Campo>

          <Campo id="contacto-mensaje" etiqueta="Mensaje" error={errores.mensaje}>
            <textarea rows={5} {...attrs('mensaje')} />
            <p className="mt-1 text-right text-xs text-tostado" aria-hidden="true">
              {datos.mensaje.trim().length}/{MAX_MENSAJE}
            </p>
          </Campo>

          <button
            type="submit"
            disabled={estado === 'enviando'}
            className="w-full rounded-full bg-terracota px-6 py-3 font-semibold text-white hover:bg-terracota-oscuro disabled:cursor-wait disabled:opacity-70"
          >
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
          </button>

          <div role="status" aria-live="polite">
            {estado === 'enviado' && (
              <p className="rounded-lg bg-green-50 px-3 py-2 font-medium text-green-800">
                ¡Mensaje enviado! Gracias por escribirnos.
              </p>
            )}
          </div>
        </form>

        <aside aria-labelledby="simulado-titulo" className="rounded-2xl border border-dashed border-cafe/30 bg-arena/50 p-5">
          <h3 id="simulado-titulo" className="text-lg font-bold text-cafe">
            Envío simulado
          </h3>
          <p className="mt-1 text-sm text-tostado">
            Esta web es una práctica: los mensajes no salen de tu navegador. Se guardan aquí para que veas que el
            envío funciona.
          </p>

          {mensajes.length === 0 ? (
            <p className="mt-4 text-sm">Todavía no hay mensajes guardados.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {mensajes.map((m) => (
                <li key={m.id} className="rounded-lg bg-white p-3 text-sm shadow-sm">
                  <p className="font-semibold">{m.nombre}</p>
                  <p className="break-all text-tostado">{m.email}</p>
                  <p className="mt-1 whitespace-pre-wrap break-words">{m.mensaje}</p>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={reiniciar}
            className="mt-4 rounded-full border border-cafe/40 px-4 py-2 text-sm font-semibold text-cafe hover:bg-white"
          >
            Reiniciar datos de ejemplo
          </button>
        </aside>
      </div>
    </section>
  )
}

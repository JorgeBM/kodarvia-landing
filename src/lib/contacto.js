// Lógica del formulario de contacto. El envío es simulado:
// los mensajes se guardan solo en el navegador (localStorage).

export const CLAVE = 'cafe-la-esquina:mensajes'
export const MIN_MENSAJE = 10
export const MAX_MENSAJE = 1000

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const limpio = (valor) => (typeof valor === 'string' ? valor.trim() : '')

export function validarContacto(datos = {}) {
  const nombre = limpio(datos.nombre)
  const email = limpio(datos.email)
  const mensaje = limpio(datos.mensaje)
  const errores = {}

  if (!nombre) errores.nombre = 'Dinos cómo te llamas.'
  else if (nombre.length > 80) errores.nombre = 'El nombre es demasiado largo (máximo 80 caracteres).'

  if (!email) errores.email = 'Necesitamos un email para responderte.'
  else if (!EMAIL.test(email)) errores.email = 'Ese email no parece válido. Ejemplo: nombre@correo.com'

  if (!mensaje) errores.mensaje = 'Escribe tu mensaje.'
  else if (mensaje.length < MIN_MENSAJE)
    errores.mensaje = `Cuéntanos un poco más (mínimo ${MIN_MENSAJE} caracteres).`
  else if (mensaje.length > MAX_MENSAJE)
    errores.mensaje = `El mensaje es demasiado largo (máximo ${MAX_MENSAJE} caracteres).`

  return errores
}

export function leerMensajes() {
  try {
    const lista = JSON.parse(localStorage.getItem(CLAVE) ?? '[]')
    return Array.isArray(lista) ? lista : []
  } catch {
    return []
  }
}

export function guardarMensaje(datos) {
  const mensaje = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    nombre: limpio(datos.nombre),
    email: limpio(datos.email),
    mensaje: limpio(datos.mensaje),
    fecha: new Date().toISOString(),
  }
  try {
    localStorage.setItem(CLAVE, JSON.stringify([mensaje, ...leerMensajes()]))
  } catch {
    // Sin almacenamiento disponible (modo privado, cuota llena): el envío
    // simulado se confirma igualmente, solo que no queda en la lista.
  }
  return mensaje
}

export function reiniciarMensajes() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // nada que reiniciar
  }
}

import { describe, it, expect } from 'vitest'
import {
  CLAVE,
  validarContacto,
  leerMensajes,
  guardarMensaje,
  reiniciarMensajes,
} from './contacto'

const valido = {
  nombre: 'Ana López',
  email: 'ana@example.com',
  mensaje: 'Hola, ¿tenéis opciones sin gluten?',
}

describe('validarContacto', () => {
  it('acepta datos válidos', () => {
    expect(validarContacto(valido)).toEqual({})
  })

  it('trata los espacios como vacío', () => {
    const e = validarContacto({ nombre: '   ', email: ' ', mensaje: '  ' })
    expect(e.nombre).toBeTruthy()
    expect(e.email).toBeTruthy()
    expect(e.mensaje).toBeTruthy()
  })

  it.each(['ana@', 'ana.com', '@example.com', 'ana @example.com', 'ana@example'])(
    'rechaza el email %s',
    (email) => {
      expect(validarContacto({ ...valido, email }).email).toBeTruthy()
    },
  )

  it('rechaza mensajes de menos de 10 caracteres', () => {
    expect(validarContacto({ ...valido, mensaje: 'Hola' }).mensaje).toBeTruthy()
  })

  it('rechaza mensajes de más de 1000 caracteres', () => {
    expect(validarContacto({ ...valido, mensaje: 'a'.repeat(1001) }).mensaje).toBeTruthy()
    expect(validarContacto({ ...valido, mensaje: 'a'.repeat(1000) })).toEqual({})
  })

  it('no falla si faltan campos', () => {
    expect(Object.keys(validarContacto({})).sort()).toEqual(['email', 'mensaje', 'nombre'])
  })
})

describe('almacenamiento', () => {
  it('guarda y lee un mensaje recortando espacios', () => {
    const guardado = guardarMensaje({ ...valido, nombre: '  Ana López  ' })
    const lista = leerMensajes()
    expect(lista).toHaveLength(1)
    expect(lista[0].nombre).toBe('Ana López')
    expect(lista[0].id).toBe(guardado.id)
    expect(lista[0].fecha).toBeTruthy()
  })

  it('usa la clave acordada', () => {
    guardarMensaje(valido)
    expect(CLAVE).toBe('cafe-la-esquina:mensajes')
    expect(localStorage.getItem(CLAVE)).toContain('ana@example.com')
  })

  it('reiniciar deja la lista vacía', () => {
    guardarMensaje(valido)
    reiniciarMensajes()
    expect(leerMensajes()).toEqual([])
  })

  it('tolera JSON corrupto', () => {
    localStorage.setItem(CLAVE, '{no json')
    expect(leerMensajes()).toEqual([])
  })

  it('tolera un valor que no es una lista', () => {
    localStorage.setItem(CLAVE, '{"a":1}')
    expect(leerMensajes()).toEqual([])
  })
})

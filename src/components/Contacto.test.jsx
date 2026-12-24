import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contacto from './Contacto'
import { leerMensajes } from '../lib/contacto'

async function rellenar(user) {
  await user.type(screen.getByLabelText(/nombre/i), 'Ana López')
  await user.type(screen.getByLabelText(/email/i), 'ana@example.com')
  await user.type(screen.getByLabelText(/mensaje/i), '¿Tenéis opciones sin gluten?')
}

describe('Contacto', () => {
  it('enviar vacío muestra errores y no guarda', async () => {
    const user = userEvent.setup()
    render(<Contacto espera={0} />)
    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }))
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(3)
    expect(screen.getByLabelText(/nombre/i)).toHaveAttribute('aria-invalid', 'true')
    expect(leerMensajes()).toEqual([])
  })

  it('enviar datos válidos confirma y guarda un mensaje', async () => {
    const user = userEvent.setup()
    render(<Contacto espera={0} />)
    await rellenar(user)
    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }))
    expect(await screen.findByText(/mensaje enviado/i)).toBeInTheDocument()
    expect(leerMensajes()).toHaveLength(1)
    expect(screen.getByLabelText(/nombre/i)).toHaveValue('')
    expect(screen.getByText('Ana López')).toBeInTheDocument()
  })

  it('una doble pulsación guarda un solo mensaje', async () => {
    const user = userEvent.setup()
    render(<Contacto espera={30} />)
    await rellenar(user)
    const boton = screen.getByRole('button', { name: /enviar mensaje/i })
    await user.dblClick(boton)
    await screen.findByText(/mensaje enviado/i)
    await waitFor(() => expect(leerMensajes()).toHaveLength(1))
  })

  it('reiniciar vacía la lista de mensajes', async () => {
    const user = userEvent.setup()
    render(<Contacto espera={0} />)
    await rellenar(user)
    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }))
    await screen.findByText(/mensaje enviado/i)
    await user.click(screen.getByRole('button', { name: /reiniciar datos de ejemplo/i }))
    expect(leerMensajes()).toEqual([])
    expect(screen.queryByText('Ana López')).not.toBeInTheDocument()
  })
})

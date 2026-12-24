// Todo el contenido es inventado para un encargo de práctica.

export const enlaces = [
  { href: '#carta', texto: 'Carta' },
  { href: '#historia', texto: 'Historia' },
  { href: '#horario', texto: 'Horario' },
  { href: '#opiniones', texto: 'Opiniones' },
  { href: '#contacto', texto: 'Contacto' },
]

export const carta = [
  {
    titulo: 'Cafés',
    icono: '☕',
    productos: [
      { nombre: 'Espresso', detalle: 'Corto, intenso, de tueste local', precio: '1,50 €' },
      { nombre: 'Café con leche', detalle: 'Con leche fresca o bebida de avena', precio: '1,90 €' },
      { nombre: 'Flat white', detalle: 'Doble espresso y microespuma', precio: '2,60 €' },
      { nombre: 'Filtro del día', detalle: 'Origen que cambia cada semana', precio: '2,40 €' },
    ],
  },
  {
    titulo: 'Bollería casera',
    icono: '🥐',
    productos: [
      { nombre: 'Croissant de mantequilla', detalle: 'Horneado cada mañana', precio: '1,80 €' },
      { nombre: 'Bizcocho de limón', detalle: 'La receta de la abuela Carmen', precio: '2,50 €' },
      { nombre: 'Napolitana de chocolate', detalle: 'Chocolate negro al 70 %', precio: '2,00 €' },
      { nombre: 'Galleta de avena', detalle: 'Con pasas y canela', precio: '1,60 €' },
    ],
  },
  {
    titulo: 'Desayunos',
    icono: '🍅',
    productos: [
      { nombre: 'Tostada con tomate', detalle: 'Pan de masa madre y aceite de oliva', precio: '2,80 €' },
      { nombre: 'Tostada de aguacate', detalle: 'Con huevo a baja temperatura', precio: '5,50 €' },
      { nombre: 'Yogur con granola', detalle: 'Fruta de temporada y miel', precio: '4,20 €' },
      { nombre: 'Desayuno La Esquina', detalle: 'Café, zumo y tostada a elegir', precio: '5,90 €' },
    ],
  },
]

export const horario = [
  { dias: 'Lunes a viernes', horas: '7:30 – 20:00' },
  { dias: 'Sábados', horas: '8:30 – 20:00' },
  { dias: 'Domingos y festivos', horas: '9:00 – 14:00' },
]

export const local = {
  direccion: 'Calle del Olmo, 12',
  zona: 'Barrio de San Telmo · 00000 Ciudad Ejemplo',
  telefono: '900 000 000',
  email: 'hola@cafelaesquina.example',
}

export const opiniones = [
  {
    texto: 'El mejor café con leche del barrio y siempre te reciben por tu nombre.',
    autor: 'Marta, vecina del 14',
  },
  {
    texto: 'Vengo a trabajar por las mañanas: buen wifi, buena música y mejor bizcocho.',
    autor: 'Dani, diseñador',
  },
  {
    texto: 'Los domingos bajamos toda la familia a por croissants. Ya es tradición.',
    autor: 'Lucía y Pablo',
  },
]

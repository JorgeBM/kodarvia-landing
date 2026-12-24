# Café La Esquina — landing de práctica

Landing de una sola página para una cafetería de barrio ficticia. Es un **encargo de práctica**: no hay cliente real ni datos de cliente, y todo el contenido (nombre, dirección, teléfono, precios y opiniones) es inventado.

**Previsualización:** https://jorgebm.github.io/kodarvia-landing/

## Cómo arrancar el proyecto

Requisitos: Node.js 22 o superior.

```bash
npm install     # instala las dependencias
npm run dev     # servidor de desarrollo en http://localhost:5173
```

Otros comandos:

```bash
npm test        # ejecuta los tests (Vitest)
npm run build   # genera la versión de producción en dist/
npm run preview # sirve dist/ en local para comprobar la versión final
```

## Qué está simulado

- **El envío del formulario de contacto.** No hay servidor ni se envía ningún correo. Al pulsar "Enviar mensaje" el formulario valida los campos, espera unos 600 ms para imitar un envío real y guarda el mensaje **solo en el navegador** (`localStorage`, clave `cafe-la-esquina:mensajes`). Ningún dato sale del dispositivo.
- **La lista "Envío simulado"** que aparece junto al formulario muestra los mensajes guardados, para que se vea que el envío funciona.
- **El contenido.** Carta, precios, horario, dirección, teléfono, email y opiniones son de ejemplo.

Validación del formulario: nombre obligatorio (máximo 80 caracteres), email con formato válido y mensaje de entre 10 y 1000 caracteres.

## Cómo reiniciar los datos de ejemplo

La página arranca sin mensajes. Para volver a ese estado después de probar el formulario:

- **Desde la página:** botón **"Reiniciar datos de ejemplo"**, en el recuadro "Envío simulado" de la sección de contacto.
- **Desde el navegador:** en las herramientas de desarrollo, consola:

  ```js
  localStorage.removeItem('cafe-la-esquina:mensajes')
  ```

  y recargar la página.

## Tecnología

- React 19 + Vite
- Tailwind CSS 4
- Vitest + Testing Library para los tests
- Sin backend, sin analítica y sin fuentes ni imágenes de terceros

## Estructura

```
src/
  App.jsx                 composición de la página
  components/             una sección por archivo (Cabecera, Hero, Carta, Historia,
                          Horario, Opiniones, Contacto, Pie)
  data/contenido.js       textos de ejemplo: carta, horario, dirección, opiniones
  lib/contacto.js         validación y guardado simulado del formulario
```

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que pasa los tests, construye el proyecto y lo publica en GitHub Pages. En el repositorio, Pages debe tener como origen **GitHub Actions** (Settings → Pages → Source).

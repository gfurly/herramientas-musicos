# Cómo colaborar

¡Gracias por el interés! Son herramientas hechas por un músico para músicos, así que lo más valioso son los **reportes de errores** y las **ideas concretas**.

- **Errores**: abrí un issue con qué hiciste, qué esperabas, qué pasó, y el navegador/dispositivo.
- **Ideas**: contá qué problema real resolverían (para qué lo usarías en un ensayo, una clase, un show).
- **Pull requests**: bienvenidos. Pedidos para que sea fácil de revisar:
  - Un cambio por PR, chico y puntual.
  - Cada app es **un solo archivo `index.html`** (HTML + CSS + JS adentro). Se mantiene así a propósito: se abre con doble clic y se publica en cualquier hosting estático. Por favor no lo conviertas a un framework o a múltiples archivos.
  - No cambies funcionalidades que ya andan sin una razón concreta.
  - Probalo en celular y en escritorio.
  - `apps/anotador-ipad/` **no se edita a mano**: se genera con `tools/anotador-ipad/build.js` desde `apps/anotador/`.
- Al contribuir aceptás que tu aporte se publique bajo la licencia MIT del repo.

# Créditos de terceros

El código propio de este repositorio es MIT (ver `LICENSE`). Algunas apps cargan o incluyen librerías de terceros, cada una con su propia licencia:

| Librería | Dónde se usa | Licencia | Cómo llega |
|---|---|---|---|
| [Lucide](https://lucide.dev) | Director de ensayo (íconos) | ISC | CDN (unpkg) |
| [Tailwind CSS](https://tailwindcss.com) | Director de ensayo (estilos) | MIT | CDN (cdn.tailwindcss.com) |
| [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) | Director de ensayo (nube, opcional) | Apache-2.0 | CDN (gstatic), solo si configurás Firebase |
| [html2canvas](https://github.com/niklasvh/html2canvas) | Anotador armónico (imagen de la lista) | MIT | CDN (cdnjs) |
| [core-js](https://github.com/zloirock/core-js) | Anotador iPad (incluido en el HTML generado) | MIT | Embebida por `tools/anotador-ipad/build.js` |
| [regenerator-runtime](https://github.com/facebook/regenerator) | Anotador iPad (incluido en el HTML generado) | MIT | Embebida por `tools/anotador-ipad/build.js` |
| Google Fonts (Bebas Neue, Lato, Space Mono, etc.) | Varias apps | SIL OFL 1.1 | CDN (Google Fonts) |

Las apps que usan CDN necesitan internet la primera vez (el Anotador iPad es la excepción: es autosuficiente salvo las fuentes).

Si agregás una librería nueva, anotala acá con su licencia.

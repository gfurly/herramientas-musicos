# Herramientas para músicos — código abierto

Apps web gratuitas para guitarristas, profes y bandas, hechas por [Germán Furlani](https://glfurlani-web.web.app/) (guitarrista, profesor y autor). Cada app es **un solo archivo HTML**, sin instalación ni cuentas: se abre en el navegador.

## Las apps

| App | Qué hace | En vivo |
|---|---|---|
| [Director de ensayo](apps/director/) | Arreglos de la banda: voces, armonía, rítmica; nube opcional | [abrir](https://glfurlani-web.web.app/director/) |
| [Anotador armónico](apps/anotador/) | Cifrado por compases, análisis, setlist y modo en vivo | [abrir](https://glfurlani-web.web.app/anotador/) |
| [Anotador (iPad viejo, offline)](apps/anotador-ipad/) | Versión ES5 + AppCache para iOS 9 | [abrir](https://glfurlani-web.web.app/anotador-ipad/) |
| [Círculo de quintas](apps/circulo/) | Tonalidades, acordes y lecciones | [abrir](https://glfurlani-web.web.app/circulo/) |
| [Metrónomo](apps/metronomo/) | Ritmos argentinos, métricas y lista de temas | [abrir](https://glfurlani-web.web.app/metronomo/) |
| [Afinador](apps/afinador/) | Cromático, guitarra, bajo y ukelele | [abrir](https://glfurlani-web.web.app/afinador/) |
| [Diapasón de escalas](apps/diapason/) | Escalas y modos en guitarra y piano | [abrir](https://glfurlani-web.web.app/diapason/) |
| [Diccionario de acordes](apps/acordes/) | Diagramas con digitación y progresiones | [abrir](https://glfurlani-web.web.app/acordes/) |
| [Oído en Gira](apps/oido/) | Juego de entrenamiento auditivo | [abrir](https://glfurlani-web.web.app/oido/) |
| [Luciérnagas](apps/luciernagas/) | Juego de notas e intervalos en el mástil | [abrir](https://glfurlani-web.web.app/luciernagas/) |
| [Hojas de clase](apps/hojas/) | Hojas con tab, acordes y escalas, a PDF | [abrir](https://glfurlani-web.web.app/hojas/) |

Todas están en línea en **https://glfurlani-web.web.app**.

## Características comunes

- **Un solo `index.html` por app**: HTML, CSS y JavaScript juntos. Sin build, sin framework.
- **Tus datos quedan en tu dispositivo** (localStorage). No hay servidor propio ni analítica.
- Funcionan en celular y escritorio.
- Interfaz en español rioplatense.

## Probarlas en tu compu

```bash
git clone https://github.com/gfurly/herramientas-musicos.git
cd herramientas-musicos
python3 -m http.server 8080
# abrí http://localhost:8080/apps/afinador/  (o la app que quieras)
```

Usá un servidor local (no doble clic) para que funcionen el micrófono y el audio.

## Publicarlas en tu propio sitio

Son archivos estáticos: sirve cualquier hosting (GitHub Pages, Firebase Hosting, Netlify…). Copiá la carpeta de la app que quieras tal cual.

## Estructura

```
apps/            una carpeta por app (index.html + README.md)
firebase/        reglas de Firestore y guía para activar la nube del Director (opcional)
tools/           generador del Anotador para iPad viejo
LICENSE          MIT
NOTICE.md        créditos y licencias de librerías de terceros
```

## Notas

- El **Director de ensayo** viene sin configuración de Firebase (modo local). Para la nube y las bandas compartidas, seguí [`firebase/README.md`](firebase/README.md) con **tu propio** proyecto.
- Las apps enlazan a mi sitio y a mi cafecito en el pie de página. Si publicás tu propia versión, podés cambiar o quitar esos enlaces.
- Cargan algunas librerías y fuentes desde CDN (ver [`NOTICE.md`](NOTICE.md)).

## Contribuir y seguridad

Ver [`CONTRIBUTING.md`](CONTRIBUTING.md) y [`SECURITY.md`](SECURITY.md).

## Licencia

[MIT](LICENSE) © 2026 Germán Furlani. Las librerías de terceros mantienen sus propias licencias ([`NOTICE.md`](NOTICE.md)).

---

¿Te sirven? [☕ Invitame un cafecito](https://cafecito.app/glfurlani)

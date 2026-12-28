# Director de ensayo

Gestor de arreglos para bandas: voces, armonía y rítmica de cada tema, modo escenario con scroll, y (opcional) guardado en la nube y bandas compartidas con Firebase.

**Probala en vivo:** https://glfurlani-web.web.app/director/

## Qué hace

- Arreglos por tema: voces, armonía y rítmica.
- Modo escenario con scroll para leer en el ensayo o en vivo.
- Guardado local (localStorage) por defecto.
- **Opcional:** nube con inicio de sesión de Google y bandas compartidas (ver [`firebase/README.md`](../../firebase/README.md)).

## Datos y privacidad

Usa **localStorage** (claves `vs_*`, `furly_theme`, `nb_piano`). No hay cuentas ni analítica (salvo el guardado opcional en tu propio Firebase).

## Dependencias y límites

Carga por CDN: Tailwind, Lucide y (si activás la nube) el SDK de Firebase. Necesita internet la primera vez. **No corre en navegadores muy viejos** (por ejemplo iOS 9).

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/director/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

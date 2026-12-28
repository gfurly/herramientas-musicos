# Diccionario de acordes

Diagramas de acordes de guitarra con digitación, en todas las posiciones del mástil, y tu progresión armada en la zona del mástil que elijas.

**Probala en vivo:** https://glfurlani-web.web.app/acordes/

## Qué hace

- Acordes abiertos y formas CAGED con cejilla.
- Armá cualquier acorde y te dice su nombre.
- Tríadas e inversiones, con lecciones.

## Datos y privacidad

Usa **localStorage** (`guitar_tuning`, `furly_theme`, `furly_tts_auto`). No hay cuentas ni analítica.

## Dependencias y límites

Sin dependencias externas salvo fuentes.

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/acordes/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

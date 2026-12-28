# Diapasón de escalas

Escalas y modos en el diapasón de la guitarra y en el piano, con posiciones, intervalos y qué tocar sobre cada acorde de una progresión.

**Probala en vivo:** https://glfurlani-web.web.app/diapason/

## Qué hace

- Sistema CAGED con la forma del acorde marcada.
- Notas en común de una progresión.
- 9 lecciones interactivas en el mástil.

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
  # y abrí http://localhost:8080/apps/diapason/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

# Anotador armónico

Armá la armonía de tus temas por compases, entendé por qué funciona cada acorde, y usá el setlist en modo vivo con pedal.

**Probala en vivo:** https://glfurlani-web.web.app/anotador/

## Qué hace

- Cifrado por compases sin letra y análisis armónico explicado.
- Piano para escuchar la progresión.
- Setlist y modo en vivo (se puede avanzar con pedal de teclado: flechas, PageUp/PageDown, espacio).
- Exportar a imagen la lista de temas (html2canvas).

## Datos y privacidad

Usa **localStorage** (todo queda en el navegador; no hay servidor). No hay cuentas ni analítica.

## Dependencias y límites

Carga html2canvas por CDN (cdnjs) para exportar imágenes.

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/anotador/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

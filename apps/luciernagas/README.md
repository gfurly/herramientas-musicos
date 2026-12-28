# Luciérnagas

Juego para aprender las notas y los intervalos en el mástil de la guitarra: atrapá las luciérnagas correctas antes de que se apaguen.

**Probala en vivo:** https://glfurlani-web.web.app/luciernagas/

## Qué hace

- Intervalos, notas y acordes en el mástil.
- Contrarreloj de 60 segundos.
- Comparte rango con Oído en Gira.

## Datos y privacidad

Usa **localStorage** (`guitar_tuning`, progreso y rango). No hay cuentas ni analítica.

## Dependencias y límites

Sin dependencias externas salvo fuentes. Necesita audio.

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/luciernagas/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

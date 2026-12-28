# Oído en Gira

Juego de entrenamiento auditivo: intervalos, acordes, escalas, progresiones, afinación y memoria melódica, con niveles infinitos y aleatorios.

**Probala en vivo:** https://glfurlani-web.web.app/oido/

## Qué hace

- De la sala de ensayo a la gira mundial.
- Rachas, récords, logros y rangos.
- Desafío del día para compartir.

## Datos y privacidad

Usa **localStorage** (progreso, rachas y logros; el rango se comparte con Luciérnagas). No hay cuentas ni analítica.

## Dependencias y límites

Sin dependencias externas salvo fuentes. Necesita audio.

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/oido/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

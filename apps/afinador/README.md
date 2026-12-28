# Afinador

Afinador cromático, de guitarra, de bajo y de ukelele. El sonido se analiza en tu dispositivo: no se graba ni se envía a ningún lado.

**Probala en vivo:** https://glfurlani-web.web.app/afinador/

## Qué hace

- Precisión de 1 a 2 cents.
- Referencia 440 o 432 Hz.
- Necesita permiso de **micrófono**.

## Datos y privacidad

Usa **localStorage** solo para el tema visual. No hay cuentas ni analítica.

## Dependencias y límites

El micrófono requiere **HTTPS o `localhost`** (ver "Cómo probarlo").

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/afinador/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

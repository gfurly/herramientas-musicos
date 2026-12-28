# Anotador armónico — versión iPad viejo (offline)

Copia del Anotador convertida a JavaScript ES5 y con caché **AppCache**, para iPads viejos (probado como objetivo: iPad 3.ª gen con iOS 9.3.5 / Safari 9) que se usan en ensayos o shows **sin internet**.

**Probala en vivo:** https://glfurlani-web.web.app/anotador-ipad/  _(no está enlazada en la web)_

## Qué hace

- Funciona sin conexión: se baja una vez con wifi y queda guardada.
- Avisa "hay una versión nueva" cuando volvés a tener wifi.
- Pasar temas entre dispositivos con "Copiar mis temas" / "Pegar temas" (texto, por Notas o mail).
- Sin exportar imágenes (no hay html2canvas en iOS 9).

## Datos y privacidad

Usa **localStorage** (en iOS, Safari y la app agregada a la pantalla de inicio pueden guardar datos por separado). No hay cuentas ni analítica.

## Dependencias y límites

**Este directorio es generado:** no lo edites a mano. Se produce con `tools/anotador-ipad/build.js` a partir de `apps/anotador/` (ver [`tools/anotador-ipad/README.md`](../../tools/anotador-ipad/README.md)). Para que el modo offline funcione, el servidor tiene que entregar `manifest.appcache` con `Content-Type: text/cache-manifest`. Ojo: AppCache está **obsoleto** y los navegadores modernos lo eliminaron; sirve solo para estos dispositivos viejos.

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/anotador-ipad/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

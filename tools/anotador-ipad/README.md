# Generador del Anotador para iPad viejo

`build.js` toma `apps/anotador/index.html` y genera `apps/anotador-ipad/` (`index.html` + `manifest.appcache`). **No modifica** el Anotador original.

## Qué hace

1. Parches de texto con verificación (si el original cambió y un parche ya no encuentra su lugar, falla en vez de generar algo roto).
2. CSS compatible con Safari 9: sin `grid` (se reemplaza por flex), sin `gap`, sin `clamp()` ni `inset`.
3. Babel (`preset-env`, destino iOS 8) → JavaScript ES5, más `core-js` y `regenerator-runtime` embebidos.
4. Polyfills (`KeyboardEvent.key`, `append`, etc.), aviso de actualización y "Copiar/Pegar mis temas".
5. Verificación de sintaxis ES5 con `acorn`.
6. Genera `manifest.appcache` con un hash de contenido para que el iPad detecte versiones nuevas.

## Uso

Requiere Node.js 18+.

```bash
cd tools/anotador-ipad
npm install
node build.js                 # lee ../../apps/anotador, escribe ../../apps/anotador-ipad
node build.js <origen.html> <carpeta-salida> <versión>   # opcional
```

## Publicar

El servidor debe responder `manifest.appcache` con `Content-Type: text/cache-manifest` y sin caché larga. En Firebase Hosting (`firebase.json`):

```json
{ "source": "**/*.appcache", "headers": [
  { "key": "Content-Type", "value": "text/cache-manifest; charset=utf-8" },
  { "key": "Cache-Control", "value": "no-cache, max-age=0" } ] }
```

## Límites conocidos

- AppCache está obsoleto: sirve solo para dispositivos viejos (iOS 9). Los navegadores actuales ya no lo soportan.
- Los temas no se sincronizan solos: se pasan por texto.
- Verificado con Chromium simulando un navegador viejo; la prueba en un iPad real queda a cargo de quien lo use.

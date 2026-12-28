# Metrónomo

Metrónomo con ritmos argentinos y populares, métricas, editor de patrones y lista de temas con su tempo.

**Probala en vivo:** https://glfurlani-web.web.app/metronomo/

## Qué hace

- Métricas de 2/4 a 12/8 y 7/8.
- 14 ritmos editables y los tuyos.
- Lista de temas con su tempo.

## Datos y privacidad

Usa **localStorage** (sonidos y ritmos propios). No hay cuentas ni analítica.

## Dependencias y límites

Sin dependencias externas salvo fuentes.

## Cómo probarlo

Es un solo archivo: `index.html`. Opciones:

- **Doble clic** sobre `index.html` (algunas funciones, como el micrófono o el audio, pueden pedir un servidor).
- **Servidor local** (recomendado), desde la raíz del repo:
  ```bash
  python3 -m http.server 8080
  # y abrí http://localhost:8080/apps/metronomo/
  ```

## Licencia

MIT — ver [`LICENSE`](../../LICENSE) y [`NOTICE.md`](../../NOTICE.md).

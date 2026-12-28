# Firebase (opcional) — solo para el Director de ensayo

El **Director de ensayo** funciona sin Firebase: guarda todo en el dispositivo (localStorage). Firebase solo agrega:

- guardado en la nube con inicio de sesión de Google (para no perder los proyectos y usarlos en varios aparatos);
- bandas compartidas entre músicos.

En esta copia pública `FIREBASE_CONFIG` está en `null`, así que arranca en modo local. Para activar la nube **con tu propio proyecto**:

1. Creá un proyecto en [Firebase Console](https://console.firebase.google.com) (alcanza con el **plan Spark, gratis**; no necesitás Blaze).
2. Agregá una app **Web** y copiá la configuración (`apiKey`, `authDomain`, `projectId`, etc.).
3. **Authentication** → Método de acceso → activá **Google**.
4. **Firestore Database** → creá la base → pestaña **Reglas** → pegá el contenido de [`firestore.rules`](firestore.rules) → Publicar.
5. **Authentication → Configuración → Dominios autorizados**: agregá el dominio donde vas a publicar la app (y `localhost` para probar).
6. En `apps/director/index.html` buscá `const FIREBASE_CONFIG = null;` y reemplazalo por tu configuración:

```js
const FIREBASE_CONFIG = {
    apiKey: "…",
    authDomain: "tu-proyecto.firebaseapp.com",
    projectId: "tu-proyecto",
    storageBucket: "…",
    messagingSenderId: "…",
    appId: "…"
};
```

## Sobre la seguridad

- La configuración web de Firebase **no es secreta**: cualquiera que abra tu app la puede ver. Lo que protege los datos son las **reglas de Firestore** y los **dominios autorizados**. Por eso el paso 4 es obligatorio.
- Las reglas incluidas limitan cada usuario a su propio documento y definen cómo se comparten las bandas. **Revisalas y probalas en el simulador de reglas** de Firebase antes de usar datos reales.
- Cada persona que haga un fork debe usar **su propio** proyecto Firebase. No uses el de otra persona.
- Nunca subas al repo claves de servicio (`serviceAccount*.json`) ni tokens.

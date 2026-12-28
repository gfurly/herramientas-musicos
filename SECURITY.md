# Seguridad

Si encontrás una vulnerabilidad, **no la publiques en un issue**. Escribime por mensaje directo a Instagram ([@glfurlani](https://instagram.com/glfurlani)) y lo reviso lo antes posible.

## Cosas a tener en cuenta si usás o modificás el código

- **Nunca subas secretos**: claves privadas, `serviceAccount*.json`, tokens o contraseñas. El `.gitignore` ya excluye los nombres más comunes, pero revisá antes de cada commit.
- La configuración web de Firebase (`apiKey`, `projectId`…) **no es un secreto** por diseño; lo que protege tus datos son las **reglas de Firestore** (`firebase/firestore.rules`) y los **dominios autorizados** de Authentication. Igual, en esta copia pública el Director viene con la configuración vacía.
- Si activás la nube con tu proyecto, revisá `firebase/README.md` antes de publicar.

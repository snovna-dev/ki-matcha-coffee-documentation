# Documentación de Ki Matcha Coffee

Sitio de documentación creado con Docusaurus para acompañar a las personas usuarias de la aplicación de inventario. Incluye una página principal, el manual de usuario y un enlace a la APK de Android en Google Drive.

## Requisitos

- Node.js 20 o superior. Se recomienda Node.js 22.
- npm y conexión a internet para instalar las dependencias.

## Ejecutar en el equipo

Abre PowerShell en la carpeta que contiene este archivo y ejecuta:

```powershell
npm ci
npm run start
```

Abre la dirección local que indique la terminal. Para detener el servidor, pulsa `Ctrl + C`. Usa `npm install` en lugar de `npm ci` únicamente si vas a actualizar dependencias o todavía no existe `package-lock.json`.

## Enlace de descarga de la APK

El botón **Descargar APK para Android** abre el enlace de Google Drive configurado en la constante `apkUrl` de `src/pages/index.js`. Las personas usuarias descargan el archivo desde Google Drive y necesitan permiso para acceder a él.

Para actualizar el instalador, reemplaza o sube la APK en Drive y comprueba que el enlace y sus permisos permitan acceder a las personas previstas. Si cambia la dirección del archivo, actualiza `apkUrl`, ejecuta `npm run build` y vuelve a publicar el sitio. Conserva el identificador de paquete y la clave de firma de la aplicación, y gestiona el código de versión de Android para permitir actualizaciones de instalaciones existentes.

## Construir y previsualizar

```powershell
npm run build
npm run serve
```

El resultado estático se genera en `build/`. `npm run serve` lo sirve localmente; pulsa `Ctrl + C` para detenerlo. Si cambias el enlace, genera nuevamente el resultado antes de previsualizarlo.

## Publicar en Netlify

1. Actualiza el valor `url` de `docusaurus.config.js` con la dirección real que tendrá el sitio. Deja `baseUrl: '/'` si se publica en la raíz del dominio.
2. Sube este proyecto a un repositorio y conéctalo a Netlify, o genera `build/` y usa el despliegue manual.
3. Para despliegue desde el repositorio, `netlify.toml` indica `npm run build`, la carpeta publicada `build` y Node.js 22. La APK se descarga desde Google Drive.
4. Publica y prueba la descarga desde un dispositivo Android.

Cada publicación reemplaza los archivos del sitio con el resultado generado. Mantén la APK y el enlace de Drive actualizados junto con cada nueva versión.

## Organización

```text
docs/                       Páginas del manual de usuario
src/pages/index.js          Página principal y botón de descarga
src/pages/index.module.css  Estilos de la página principal
src/css/custom.css          Colores y estilos compartidos
static/img/                 Logo y favicon de Ki Matcha Coffee
sidebars.js                 Orden de navegación del manual
docusaurus.config.js        Configuración del sitio
netlify.toml                Configuración de construcción para Netlify
```

El contenido del manual se basa en los módulos y permisos del frontend revisados al crear este proyecto. Actualízalo cuando cambien las pantallas o reglas de la aplicación.

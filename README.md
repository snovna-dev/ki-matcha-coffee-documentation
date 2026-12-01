# Documentación de Ki Matcha Coffee

Sitio de documentación creado con Docusaurus para acompañar a las personas usuarias de la aplicación de inventario. Incluye una página principal, el manual de usuario y un espacio para publicar la APK de Android.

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

## Agregar o actualizar la APK

1. Genera una APK instalable y firmada de la aplicación, configurada para conectarse a los servicios que usarán los dispositivos.
2. Copia el archivo en `static/descargas/` con el nombre exacto **`ki-matcha-coffee.apk`**.
3. Reinicia `npm run start` si estás usando el servidor de desarrollo. Para publicar, vuelve a ejecutar `npm run build` y despliega el nuevo resultado.
4. Abre la página principal y verifica **Descargar APK para Android** y el archivo descargado.

El sitio comprueba la existencia del archivo cuando se inicia el servidor o se construye; si falta o está vacío, muestra un botón deshabilitado. Añadir o reemplazar el archivo en el código fuente no modifica un sitio ya publicado: debes construir y desplegar otra vez. El APK no viene incluido mientras no se coloque en la carpeta indicada.

Por ejemplo, si ya tienes una APK en otra ubicación:

```powershell
Copy-Item -LiteralPath 'C:\ruta\a\tu-aplicacion.apk' -Destination '.\static\descargas\ki-matcha-coffee.apk'
```

Para permitir la actualización de una instalación existente, conserva el identificador de paquete y la clave de firma de la aplicación, y gestiona el código de versión de Android en cada nueva versión.

## Construir y previsualizar

```powershell
npm run build
npm run serve
```

El resultado estático se genera en `build/`. `npm run serve` lo sirve localmente; pulsa `Ctrl + C` para detenerlo. Si añades o cambias la APK, genera nuevamente el resultado antes de previsualizarlo.

## Publicar en Netlify

1. Actualiza el valor `url` de `docusaurus.config.js` con la dirección real que tendrá el sitio. Deja `baseUrl: '/'` si se publica en la raíz del dominio.
2. Sube este proyecto a un repositorio y conéctalo a Netlify, o genera `build/` y usa el despliegue manual.
3. Para despliegue desde el repositorio, `netlify.toml` indica `npm run build`, la carpeta publicada `build` y Node.js 22. El archivo APK debe estar disponible dentro de `static/descargas/` en el entorno de construcción; si el repositorio es público, también lo será su contenido.
4. Publica y prueba la descarga desde un dispositivo Android.

Netlify indica que las cargas manuales mediante arrastrar y soltar pueden atascarse con archivos individuales de más de 10 MB. Si la APK es grande, revisa las opciones de despliegue y los límites vigentes de tu plan; también puedes alojar el instalador en un servicio de archivos apropiado y modificar el enlace de la página principal para apuntar a él.

Cada publicación reemplaza los archivos del sitio con el resultado generado. Mantén la APK y los enlaces actualizados junto con la nueva versión.

## Organización

```text
docs/                       Páginas del manual de usuario
src/pages/index.js          Página principal y botón de descarga
src/pages/index.module.css  Estilos de la página principal
src/css/custom.css          Colores y estilos compartidos
static/img/                 Logo y favicon de Ki Matcha Coffee
static/descargas/           Lugar para ki-matcha-coffee.apk
sidebars.js                 Orden de navegación del manual
docusaurus.config.js        Configuración del sitio y comprobación de la APK
netlify.toml                Configuración de construcción para Netlify
```

El contenido del manual se basa en los módulos y permisos del frontend revisados al crear este proyecto. Actualízalo cuando cambien las pantallas o reglas de la aplicación.

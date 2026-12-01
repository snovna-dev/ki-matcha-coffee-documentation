---
title: Sincronización y modo sin conexión
sidebar_label: Sincronización y modo sin conexión
---

La aplicación conserva una copia local de información sincronizada mediante PowerSync. Cuando el dispositivo recupera internet, puede actualizar esa copia y enviar ciertas operaciones pendientes mientras la aplicación permanece activa.

## Antes de perder la conexión

1. Entra a la aplicación con internet, usando la cuenta autorizada.
2. Espera a que se complete la sincronización inicial de los datos que necesitas.
3. Abre los formularios de ventas y devoluciones que vayas a usar, y espera a que carguen el catálogo y los permisos.
4. Trabaja desde la APK instalada o una compilación de desarrollo con almacenamiento persistente. En Expo Go la cola no se conserva al cerrar la aplicación y el registro sin conexión está deshabilitado.

La primera autenticación y el acceso tras el vencimiento de la sesión requieren conexión. Los datos disponibles sin internet corresponden a la última sincronización y pueden haber cambiado en otro dispositivo.

## ¿Qué puedo hacer sin internet?

| Actividad | Comportamiento |
| --- | --- |
| Consultar información descargada | Se muestran los últimos datos guardados en el dispositivo, sujetos a permisos. |
| Registrar ventas y devoluciones | Pueden guardarse como pendientes si la cuenta, los permisos y los datos necesarios ya están disponibles. |
| Crear compras, proveedores, niveles o administrar catálogos y accesos | Requiere conexión; estas acciones no se encolan. |

Las ventas y devoluciones pendientes aún no están confirmadas por el servidor y no actualizan el kardex visible hasta que se acepten y se sincronicen. Las existencias mostradas no descuentan las operaciones pendientes; comprueba el aviso antes de registrar una nueva operación.

## Recuperar la conexión

1. Conecta el dispositivo a internet y deja abierta la aplicación.
2. Abre **Ver operaciones** desde el aviso de sincronización o **Ver operaciones de sincronización** en Registro de movimientos.
3. Revisa los estados: **Pendiente**, **En espera de reintento**, **Necesita revisión**, **Sincronizada** o **Descartada**.
4. Los fallos temporales se reintentan automáticamente. Si una operación necesita revisión, consulta su motivo y corrígelo con el responsable antes de usar **Reintentar operación**. Usa **Descartar operación** solo si decides que esa operación rechazada no debe enviarse.
5. Si la sesión ha caducado, inicia sesión otra vez con la misma cuenta y revisa los pendientes.

El servidor valida nuevamente permisos, datos y existencias. Si la aplicación está cerrada, abre la app con conexión para completar el envío. Borrar los datos o desinstalarla puede eliminar la información y las operaciones guardadas en el dispositivo.

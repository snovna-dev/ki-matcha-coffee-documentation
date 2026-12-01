---
title: Navegación, roles y permisos
sidebar_label: Navegación y permisos
---

## Panel de control

Después de ingresar, verás tarjetas para abrir los módulos autorizados. Según tu cuenta, pueden aparecer **Productos e insumos**, **Historial de movimientos**, **Stock y disponibilidad**, **Niveles mínimos y alertas**, **Usuarios y roles**, **Categorías y unidades**, **Registro de movimientos** y **Proveedores y compras**.

Usa el botón de inicio o el de volver que aparece en las pantallas para navegar. En las listas puedes utilizar los buscadores y filtros disponibles. En la tarjeta de niveles, el círculo rojo de la campana indica la cantidad de artículos agotados; si no hay agotados, no se muestra.

## ¿Qué determina el acceso?

Una persona administradora asigna roles a cada usuario y permisos a los roles. La aplicación revisa los permisos efectivos; el nombre de un rol por sí solo no habilita una función. La API vuelve a comprobar los permisos al recibir una operación.

| Tarea | Permiso necesario |
| --- | --- |
| Consultar stock, movimientos y alertas | `INVENTARIO_CONSULTAR` |
| Crear o editar niveles | `INVENTARIO_CONSULTAR` y el permiso de administración del tipo de artículo |
| Consultar proveedores | `PROVEEDORES_CONSULTAR` |
| Crear proveedores | `PROVEEDORES_ADMINISTRAR` |
| Editar o inactivar proveedores | `PROVEEDORES_CONSULTAR` y `PROVEEDORES_ADMINISTRAR` |
| Consultar compras | `COMPRAS_CONSULTAR` |
| Registrar compras y seleccionar proveedor | `COMPRAS_REGISTRAR` y `PROVEEDORES_CONSULTAR` |
| Registrar una venta | `VENTAS_REGISTRAR` |
| Registrar una devolución | `INVENTARIO_REGISTRAR` e `INVENTARIO_CONSULTAR` |
| Administrar usuarios y roles | `ACCESOS_ADMINISTRAR` |
| Administrar categorías y unidades | `CATALOGOS_ADMINISTRAR` |
| Acceder a productos o insumos | `PRODUCTOS_ADMINISTRAR` o `INSUMOS_ADMINISTRAR`, según el tipo |

Si el módulo o el botón que necesitas no aparece, pide al administrador que revise tus permisos. Al recuperar la conexión, el sistema puede recibir cambios realizados en tus permisos desde otro dispositivo.

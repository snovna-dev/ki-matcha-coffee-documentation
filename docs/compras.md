---
title: Compras
sidebar_label: Compras
---

## Registrar una compra

Antes de comenzar, verifica que exista un proveedor activo y que los artículos estén registrados. Necesitas conexión, permiso para registrar compras y permiso para consultar proveedores.

1. En **Proveedores y compras**, abre **Compras** y selecciona **Nueva compra**. Según tus permisos, podrías encontrar la opción directamente en el módulo.
2. En cada línea, elige el **Tipo de artículo**: insumo o producto de reventa. Busca y selecciona el artículo disponible.
3. Registra la cantidad y el costo unitario. Si corresponde, añade la fecha de vencimiento y el número de lote; si dejas el número vacío, el sistema puede generarlo automáticamente.
4. Selecciona **Agregar otro artículo** si necesitas más líneas. Revisa la información de cada una.
5. Elige el proveedor. Si corresponde, abre **Agregar datos de factura** y completa número, impuestos u observación.
6. Selecciona **Guardar compra** y espera la confirmación antes de salir o volver a intentarlo.

La cantidad debe ser mayor que cero y el costo no puede ser negativo. Si ingresas una fecha de vencimiento, debe ser válida y no anterior al día actual. El formulario muestra cualquier dato que debas corregir.

:::caution Sin conexión
Las compras necesitan conexión con la API. No se guardan en la cola para enviarse después.
:::

## Consultar compras y trazabilidad

En **Compras**, busca por proveedor, número de factura o compra. Puedes filtrar por estado y fechas, y abrir un registro para ver sus artículos y lotes. En el [detalle de stock](./stock-y-alertas.md#detalle-de-un-artículo) también puedes revisar la compra y el proveedor relacionados con un lote, si tu cuenta tiene los permisos correspondientes y la información está disponible.

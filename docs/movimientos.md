---
title: Ventas, devoluciones y movimientos
sidebar_label: Movimientos
---

## Registrar una salida por venta

1. Abre **Registro de movimientos** y selecciona **Salidas**.
2. Si lo necesitas, filtra por categoría. Busca el producto y selecciona su presentación.
3. Ingresa la cantidad vendida. Puedes agregar otros productos a la misma venta.
4. Selecciona el medio de pago y agrega una observación si corresponde.
5. Revisa el total estimado y selecciona **Registrar venta**. Espera el mensaje de confirmación o de operación pendiente.

Los precios y las existencias mostrados son estimados. La API confirma la venta y aplica el precio y la receta vigentes cuando recibe la operación.

## Registrar una devolución al proveedor

1. En **Registro de movimientos**, selecciona **Devoluciones**.
2. Elige si se trata de un insumo o mercancía de reventa y busca el artículo.
3. Revisa las existencias y selecciona el origen: un lote disponible o saldo sin lote.
4. Escoge una unidad compatible, ingresa la cantidad y escribe el motivo.
5. Revisa el efecto estimado y selecciona **Registrar devolución**. Espera el resultado.

El servidor confirma el retiro. Cuando hay conexión puedes consultar el recibo y la existencia resultante. Los lotes vencidos activos con existencias pueden seleccionarse para devolución.

## Consultar el historial

En el panel, abre **Historial de movimientos** para revisar la actividad registrada. En **Registro de movimientos** también puedes ver la actividad reciente y acceder a **Ver operaciones de sincronización**, según tus permisos.

Las entradas al inventario se gestionan mediante el registro de compras. La aplicación no presenta actualmente un formulario funcional de entrada manual independiente.

Las ventas y devoluciones pueden quedar pendientes cuando se trabaja sin conexión. Antes de usarlas así, revisa los requisitos y límites en [Sincronización y modo sin conexión](./sincronizacion-y-modo-sin-conexion.md).

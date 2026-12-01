---
title: Stock, disponibilidad y alertas
sidebar_label: Stock y alertas
---

## Consultar existencias

1. Abre **Stock y disponibilidad** desde el panel.
2. En el selector, elige **Insumos** o **Productos**.
3. Escribe el nombre en el buscador. Abre el botón de filtros para seleccionar una categoría o un estado; utiliza **Limpiar filtros** cuando lo necesites.
4. Revisa las tarjetas de resumen y selecciona un artículo para abrir su detalle.

El estado del stock se calcula a partir del saldo y los niveles configurados. Para decidir si un artículo puede utilizarse, revisa también su disponibilidad y el estado de los lotes.

## Detalle de un artículo

El detalle permite consultar el saldo del kardex, el estimado utilizable, las cantidades en lotes utilizables o vencidos, el saldo sin lote y los niveles mínimo y máximo. También presenta los lotes, su fecha de ingreso y vencimiento, y sus cantidades.

Si tienes acceso a compras y proveedores y los datos están disponibles, cada lote puede mostrar la compra, la factura y el proveedor relacionados. Si la información aún no se ha sincronizado o la cuenta no tiene permisos, algunas referencias pueden no aparecer.

:::info Disponibilidad estimada
El estimado excluye lotes vencidos e inactivos y no reserva existencias. Otros movimientos pueden modificar el saldo antes de que el servidor confirme una operación.
:::

## Configurar o editar un nivel

1. Abre **Niveles mínimos y alertas** desde el panel.
2. Para configurar un artículo, selecciona **Nuevo nivel**. Elige **Insumo** o **Producto de reventa**, busca el artículo y selecciónalo.
3. Ingresa el nivel mínimo y, si lo necesitas, el máximo. Selecciona **Guardar cambios**.
4. Para editar un nivel existente, busca el artículo en la lista, abre su detalle y selecciona **Editar nivel**.

La edición requiere conexión y permisos para consultar inventario y administrar el tipo de artículo. El artículo debe estar activo. En productos de reventa, el nivel se configura sobre la mercancía vinculada; las presentaciones que compartan esa mercancía comparten el nivel.

La campana del panel puede mostrar un indicador rojo con la cantidad de artículos agotados. Las alertas de esta versión se consultan dentro de la aplicación.

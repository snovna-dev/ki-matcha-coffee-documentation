/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  manualSidebar: [
    'introduccion',
    'primeros-pasos',
    'navegacion-y-permisos',
    {
      type: 'category',
      label: 'Operación diaria',
      collapsed: false,
      items: ['productos-y-catalogos', 'proveedores', 'compras', 'stock-y-alertas', 'movimientos'],
    },
    'usuarios-y-roles',
    'sincronizacion-y-modo-sin-conexion',
    'solucion-de-problemas',
  ],
};

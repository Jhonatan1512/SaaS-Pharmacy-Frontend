import { TableAction, TableColumn } from "../../../shared/components/data-table/data-table.model";

export const PRODUCTOCONFIG_TABLE_COLUMNS: TableColumn[] = [
  { key: 'productoNombre', label: 'Producto', type: 'stack', subKey: 'sedeNombre' },
  { key: 'stockMinimoUnidades', label: 'Stock Mínimo', type: 'text', align: 'right', width: '140px' },
  { key: 'stockDeseadoUnidades', label: 'Stock Deseado', type: 'text', align: 'right', width: '140px' },
  { key: 'diasAnticipacionVencimiento', label: 'Anticip. Venc. (días)', type: 'badge', align: 'center', width: '160px' },
];

export const TABLE_ACTIONS: TableAction[] = [
    {id: 'edit', label: 'Editar Configuración', icon: 'edit', tone: 'primary'}
]

export const PRODUCTO_SEARCHABLE_KEYS: string[] = [
  'NombreProducto',
  'nombreSede',
];
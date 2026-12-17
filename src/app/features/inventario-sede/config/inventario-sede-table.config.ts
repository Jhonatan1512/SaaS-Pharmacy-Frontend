import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const INVENTARIO_SEDE_COLUMNS: TableColumn[] = [
  { key: 'codigoLote', label: 'Lote', type: 'code', width: '135px' },
  {
    key: 'nombreProducto',
    label: 'Producto / Sede',
    type: 'stack',
    subKey: 'nombreSede',
  },
  {
    key: 'stockFisicoUnidades',
    label: 'Stock',
    type: 'text',
    align: 'right',
    width: '100px',
  },
  {
    key: 'precioVentaUnidad',
    label: 'P. Unidad',
    type: 'currency',
    align: 'right',
    width: '115px',
  },
  {
    key: 'precioVentaBlister',
    label: 'P. Blister',
    type: 'currency',
    align: 'right',
    width: '115px',
  },
  {
    key: 'precioVentaCaja',
    label: 'P. Caja',
    type: 'currency',
    align: 'right',
    width: '115px',
  },
  {
    key: 'estado',
    label: 'Estado',
    type: 'badge',
    width: '130px',
  },
];

export const INVENTARIO_SEDE_ACTIONS: TableAction[] = [
  { id: 'detail', label: 'Ver detalle completo', icon: 'visibility', tone: 'neutral' },
  { id: 'edit', label: 'Editar precios / stock', icon: 'edit', tone: 'primary' },
];

export const INVENTARIO_SEDE_SEARCHABLE_KEYS: string[] = [
  'codigoLote',
  'nombreProducto',
  'nombreSede',
  'estado',
];
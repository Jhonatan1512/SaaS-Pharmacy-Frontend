import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const INVENTARIO_CENTRAL_COLUMNS: TableColumn[] = [
  { key: 'codigoLote', label: 'Lote', type: 'code', width: '145px' },
  {
    key: 'nombreComercial',
    label: 'Producto / Principio Activo',
    type: 'stack',
    subKey: 'principioActivo',
  },
  { key: 'fechaVencimiento', label: 'Vencimiento', type: 'text' },
  { key: 'stockFisicoUnidades', label: 'Stock Físico', type: 'text', align: 'right', width: '120px' },
];

export const INVENTARIO_CENTRAL_ACTIONS: TableAction[] = [
  { id: 'detail', label: 'Ver detalle completo', icon: 'visibility', tone: 'neutral' },
  { id: 'adjust', label: 'Ajustar stock / mínimo', icon: 'tune', tone: 'primary' },
];

export const INVENTARIO_CENTRAL_SEARCHABLE_KEYS: string[] = [
  'codigoLote',
  'nombreComercial',
  'principioActivo',
];
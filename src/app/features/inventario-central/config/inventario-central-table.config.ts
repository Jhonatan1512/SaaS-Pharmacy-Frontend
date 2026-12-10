import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const INVENTARIO_CENTRAL_COLUMNS: TableColumn[] = [
  { key: 'codigoLote', label: 'Lote', type: 'code', width: '135px' },
  {
    key: 'nombreComercial',
    label: 'Producto / Principio Activo',
    type: 'stack',
    subKey: 'principioActivo',
  },
  { key: 'fechaVencimientoTexto', label: 'Vencimiento', type: 'text', width: '125px' },
  { key: 'stockFisicoTexto', label: 'Stock Físico', type: 'text', align: 'right', width: '120px' },
  { key: 'stockMinimoTexto', label: 'Stock Mín.', type: 'text', align: 'right', width: '110px' },
  {
    key: 'costoUnitario',
    label: 'Costo Unit.',
    type: 'currency',
    align: 'right',
    width: '115px',
  },
  {
    key: 'nivelStockTexto',
    label: 'Disponibilidad',
    type: 'badge',
    width: '130px',
    badgeMap: {
      Optimo: { label: 'Óptimo', tone: 'success' },
      StockBajo: { label: 'Stock bajo', tone: 'warning' },
      Agotado: { label: 'Agotado', tone: 'danger' },
    },
  },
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
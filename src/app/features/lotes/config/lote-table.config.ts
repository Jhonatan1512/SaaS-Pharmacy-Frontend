import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const LOTE_TABLE_COLUMNS: TableColumn[] = [
  { key: 'codigoLote', label: 'Código Lote', type: 'code', width: '140px' },
  {
    key: 'productoNombre',
    label: 'Producto Asociado',
    type: 'stack',
    subKey: 'productoPresentacion',
  },
  { key: 'fechaVencimientoTexto', label: 'Vencimiento', type: 'text', width: '130px' },
  {
    key: 'precioCostoUnitario',
    label: 'Costo Unit.',
    type: 'currency',
    align: 'right',
    width: '125px',
  },
  { key: 'fechaCreacionTexto', label: 'Fecha Ingreso', type: 'text', width: '130px' },
  {
    key: 'vigenciaTexto',
    label: 'Vigencia',
    type: 'badge',
    width: '130px',
    badgeMap: {
      Vigente: { label: 'Vigente', tone: 'success' },
      PorVencer: { label: 'Por vencer', tone: 'warning' },
      Vencido: { label: 'Vencido', tone: 'danger' },
    },
  },
];

export const LOTE_TABLE_ACTIONS: TableAction[] = [
  { id: 'edit', label: 'Editar lote', icon: 'edit', tone: 'primary' },
  { id: 'kardex', label: 'Ver movimientos del lote', icon: 'history', tone: 'neutral' },
];

export const LOTE_SEARCHABLE_KEYS: string[] = [
  'codigoLote',
  'productoNombre',
  'fechaVencimientoTexto',
];
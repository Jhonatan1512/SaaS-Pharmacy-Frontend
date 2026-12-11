import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const KARDEX_TABLE_COLUMNS: TableColumn[] = [
  { key: 'fecha', label: 'Fecha / Hora', type: 'datetime', width: '150px' },
  { key: 'nombreSede', label: 'Sede / Almacén', type: 'text', width: '185px' },
  { key: 'codigoLote', label: 'Lote', type: 'code', width: '135px' },
  {
    key: 'tipoMovimiento',
    label: 'Movimiento',
    type: 'badge',
    width: '155px',
    badgeMap: {
      INGRESO_LOTE: { label: 'Ingreso Lote', tone: 'success' },
      SALIDA_LOTE: { label: 'Salida Lote', tone: 'info' },
      VENTA: { label: 'Venta', tone: 'primary' },
      MERMA: { label: 'Merma', tone: 'warning' },
      AJUSTE_NEGATIVO: { label: 'Ajuste Negativo', tone: 'danger' },
    },
  },
  { key: 'cantidadUnidades', label: 'Cantidad', type: 'text', align: 'right', width: '105px' },
  { 
    key: 'stockAnteriorUnidades', 
    label: 'Stock Ant. → Nuevo', 
    type: 'text', 
    align: 'center', 
    width: '155px', 
    subKey: 'stockNuevoUnidades' 
  },
  {
    key: 'precioCostoUnitario',
    label: 'Costo Unit.',
    type: 'currency',
    align: 'right',
    width: '115px',
  },
];

export const KARDEX_TABLE_ACTIONS: TableAction[] = [
  { id: 'voucher', label: 'Ver detalle de movimiento', icon: 'receipt_long', tone: 'neutral' },
];

export const KARDEX_SEARCHABLE_KEYS: string[] = [
  'nombreSede',
  'codigoLote',
  'tipoMovimiento',
  'fechaTexto',
];
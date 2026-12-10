import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const KARDEX_TABLE_COLUMNS: TableColumn[] = [
  { key: 'fechaTexto', label: 'Fecha / Hora', type: 'text', width: '150px' },
  { key: 'nombreSede', label: 'Sede / Almacén', type: 'text', width: '185px' },
  { key: 'codigoLote', label: 'Lote', type: 'code', width: '135px' },
  {
    key: 'tipoMovimiento',
    label: 'Movimiento',
    type: 'badge',
    width: '155px',
    badgeMap: {
      INGRESO_COMPRA: { label: 'Ingreso Compra', tone: 'success' },
      SALIDA_VENTA: { label: 'Salida Venta', tone: 'info' },
      TRASLADO_SALIDA: { label: 'Traslado Salida', tone: 'warning' },
      TRASLADO_INGRESO: { label: 'Traslado Ingreso', tone: 'success' },
      AJUSTE_NEGATIVO: { label: 'Ajuste Negativo', tone: 'danger' },
    },
  },
  { key: 'cantidadTexto', label: 'Cantidad', type: 'text', align: 'right', width: '105px' },
  { key: 'saldoTexto', label: 'Stock Ant. → Nuevo', type: 'text', align: 'center', width: '155px' },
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
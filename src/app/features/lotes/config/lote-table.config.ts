import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const LOTE_TABLE_COLUMNS: TableColumn[] = [
  { key: 'codigoLote', label: 'Código Lote', type: 'code', width: '140px' },
  {
    key: 'nombreProducto',
    label: 'Producto Asociado',
    type: 'stack',
    subKey: 'productoPresentacion',
  },
  { key: 'fechaVencimiento', label: 'Vencimiento', type: 'text' },
  {
    key: 'precioCostoUnitario',
    label: 'Costo Unit.',
    type: 'currency',
    align: 'center',
    width: '110px',
  },
  { key: 'fechaCreacion', label: 'Fecha Ingreso', type: 'text' },
  {key: 'cantidadInicialUnidades', label: 'Cantidad Unidades', type: 'text'}
];

export const LOTE_TABLE_ACTIONS: TableAction[] = [
  { id: 'edit', label: 'Editar lote', icon: 'edit', tone: 'primary' },
  { id: 'kardex', label: 'Ver movimientos del lote', icon: 'history', tone: 'warning' },
];
 
export const LOTE_SEARCHABLE_KEYS: string[] = [
  'codigoLote',
  'productoNombre',
  'fechaVencimientoTexto',
];
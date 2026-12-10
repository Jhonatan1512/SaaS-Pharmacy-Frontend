import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const PRODUCTO_TABLE_COLUMNS: TableColumn[] = [
  { key: 'codigoMostrar', label: 'Cód. Barras / SUNAT', type: 'code', width: '145px' },
  {
    key: 'nombreComercial',
    label: 'Producto / Principio Activo',
    type: 'stack',
    subKey: 'principioActivo',
  },
  {
    key: 'presentacion',
    label: 'Presentación / Reg. Sanitario',
    type: 'stack',
    subKey: 'registroSanitario',
    width: '205px',
  },
  { key: 'precioUnidad', label: 'P. Unidad', type: 'currency', align: 'right', width: '110px' },
  { key: 'precioCaja', label: 'P. Caja', type: 'currency', align: 'right', width: '110px' },
  {
    key: 'controlTexto',
    label: 'Control',
    type: 'badge',
    width: '125px',
    badgeMap: {
      Psicotropico: { label: 'Psicotrópico', tone: 'warning' },
      Estandar: { label: 'Estándar', tone: 'neutral' },
    },
  },
  {
    key: 'estadoTexto',
    label: 'Estado',
    type: 'badge',
    width: '115px',
    badgeMap: {
      Activo: { label: 'Activo', tone: 'success' },
      Inactivo: { label: 'Inactivo', tone: 'neutral' },
    },
  },
];

export const PRODUCTO_TABLE_ACTIONS: TableAction[] = [
  { id: 'detail', label: 'Ver ficha técnica', icon: 'visibility', tone: 'neutral' },
  { id: 'edit', label: 'Editar producto', icon: 'edit', tone: 'primary' },
  {
    id: 'toggle',
    label: 'Cambiar estado',
    icon: 'block',
    labelFn: (row) => (row.estadoTexto === 'Activo' ? 'Desactivar producto' : 'Activar producto'),
    iconFn: (row) => (row.estadoTexto === 'Activo' ? 'block' : 'check_circle'),
    toneFn: (row) => (row.estadoTexto === 'Activo' ? 'danger' : 'success'),
  },
];

export const PRODUCTO_SEARCHABLE_KEYS: string[] = [
  'codigoMostrar',
  'nombreComercial',
  'principioActivo',
  'registroSanitario',
];
import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const SERIE_COMPROBANTE_COLUMNS: TableColumn[] = [
  {
    key: 'serie',
    label: 'Serie',
    type: 'code',
    width: '120px',
  },
  {
    key: 'tipoComprobanteNombre',
    label: 'Tipo / Sede',
    type: 'stack',
    subKey: 'nombreSede',
  },
  {
    key: 'ultimoCorrelativo',
    label: 'Último correlativo',
    type: 'text',
    align: 'right',
    width: '150px',
  },
  {
    key: 'activo',
    label: 'Estado',
    type: 'badge',
    width: '120px',
    badgeMap: {
      Activo: { label: 'Activo', tone: 'success' },
      Inactivo: { label: 'Inactivo', tone: 'danger' },
    },
  },
];

export const SERIE_COMPROBANTE_ACTIONS: TableAction[] = [
  {
    id: 'toggle',
    label: 'Cambiar estado',
    icon: 'power_settings_new',
    labelFn: (row) => (row.activo === 'Activo' ? 'Desactivar producto' : 'Activar producto'),
    iconFn: (row) => (row.activo === 'Activo' ? 'block' : 'check_circle'),
    toneFn: (row) => (row.activo === 'Activo' ? 'danger' : 'success'),
  },
];

export const SERIE_COMPROBANTE_SEARCHABLE_KEYS: string[] = [
  'serie',
  'tipoComprobanteNombre',
  'nombreSede',
];
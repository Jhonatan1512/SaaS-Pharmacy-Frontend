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
  },
];

export const SERIE_COMPROBANTE_ACTIONS: TableAction[] = [
  { id: 'toggle', label: 'Activar / Desactivar', icon: 'power_settings_new', tone: 'neutral' },
];

export const SERIE_COMPROBANTE_SEARCHABLE_KEYS: string[] = [
  'serie',
  'tipoComprobanteNombre',
  'nombreSede',
];
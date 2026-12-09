import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const SEDE_TABLE_COLUMNS: TableColumn[] = [
  { key: 'ubigeo', label: 'Ubigeo', type: 'code', width: '105px' },
  { key: 'nombre', label: 'Sucursal', type: 'stack', subKey: 'direccion' },
  { key: 'distrito', label: 'Jurisdicción', type: 'stack', subKey: 'ubicacionGeografica' },
  { key: 'telefono', label: 'Teléfono', type: 'text', width: '150px' },
  {
    key: 'estadoTexto',
    label: 'Estado',
    type: 'badge',
    width: '130px',
    badgeMap: {
      Activa: { label: 'Operativa', tone: 'success' },
      Inactiva: { label: 'Inactiva', tone: 'danger' },
    },
  },
];

export const SEDE_TABLE_ACTIONS: TableAction[] = [
  { id: 'edit', label: 'Editar sede', icon: 'edit', tone: 'primary' },
  {
    id: 'toggle',
    label: 'Cambiar disponibilidad',
    icon: 'block',
    labelFn: (row) => (row.estadoTexto === 'Activa' ? 'Desactivar sede' : 'Activar sede'),
    iconFn: (row) => (row.estadoTexto === 'Activa' ? 'block' : 'check_circle'),
    toneFn: (row) => (row.estadoTexto === 'Activa' ? 'danger' : 'success'),
  },
];

export const SEDE_SEARCHABLE_KEYS: string[] = [
  'ubigeo',
  'nombre',
  'direccion',
  'departamento',
  'provincia',
  'distrito',
  'telefono',
];
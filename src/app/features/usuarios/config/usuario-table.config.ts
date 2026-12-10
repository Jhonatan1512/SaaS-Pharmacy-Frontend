import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';

export const USUARIO_TABLE_COLUMNS: TableColumn[] = [
  { key: 'documento', label: 'DNI/RUC', type: 'code', width: '115px' },  
  { key: 'nombreCompleto', label: 'Colaborador', type: 'stack' },
  {key: 'email', label: 'Email', type: 'badge'},
  {
    key: 'rol',
    label: 'Rol Asignado',
    type: 'badge',
    width: '155px',
    badgeMap: {      
      Gerente: { label: 'Administrador', tone: 'success' },
      Farmaceutico: { label: 'Farmacéutico', tone: 'info' },
    },
  },
  { key: 'sedeNombre', label: 'Sede Asignada', type: 'text', width: '190px' },
  {
    key: 'estadoTexto',
    label: 'Estado',
    type: 'badge',
    width: '125px',
    badgeMap: {
      Activo: { label: 'Activo', tone: 'success' },
      Inactivo: { label: 'Inactivo', tone: 'danger' },
    },
  },
]; 
 
export const USUARIO_TABLE_ACTIONS: TableAction[] = [
  { id: 'edit', label: 'Editar usuario', icon: 'edit', tone: 'primary' },
  { id: 'password', label: 'Cambiar Contraseña', icon: 'key', tone: 'warning'},
  {
    id: 'toggle',
    label: 'Cambiar estado',
    icon: 'block',
    labelFn: (row) => (row.estadoTexto === 'Activo' ? 'Desactivar usuario' : 'Activar usuario'),
    iconFn: (row) => (row.estadoTexto === 'Activo' ? 'block' : 'check_circle'),
    toneFn: (row) => (row.estadoTexto === 'Inactivo' ? 'danger' : 'success'),
  },
];

export const USUARIO_SEARCHABLE_KEYS: string[] = [
  'documento',
  'nombreCompleto',
  'email',
  'rol',
  'sedeNombre',
];
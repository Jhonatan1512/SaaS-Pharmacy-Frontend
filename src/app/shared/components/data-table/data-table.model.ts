export type ColumnType = 'text' | 'code' | 'stack' | 'badge' | 'currency' | 'datetime';

export interface TableColumn<T = any> {
  key: string; 
  label: string;
  type?: ColumnType;
  subKey?: string;
  badgeMap?: Record<string, { label: string; tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'primary' }>;
  align?: 'left' | 'center' | 'right';
  width?: string;
} 

export type ActionTone = 'neutral' | 'primary' | 'success' | 'danger' | 'warning';

export interface TableAction<T = any> {
  id: string;
  label: string;
  icon: string;
  tone?: ActionTone;
  labelFn?: (row: T) => string;
  iconFn?: (row: T) => string;
  toneFn?: (row: T) => ActionTone;
}
export type ColumnType = 'text' | 'code' | 'stack' | 'badge' | 'currency';

export interface TableColumn<T = any> {
  key: string;
  label: string;
  type?: ColumnType;
  subKey?: string;
  badgeMap?: Record<string, { label: string; tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }>;
  align?: 'left' | 'center' | 'right';
  width?: string;
}

export interface TableAction<T = any> {
  id: string;
  label: string;
  icon: string;
  tone?: 'primary' | 'neutral' | 'danger';
}
export type AlertSeverity = 'critica' | 'advertencia' | 'info';
export type PeriodoComparativo = '7d' | 'mes';

export interface IngresosResumen {
  montoHoy: number;
  crecimiento7d: number;
  crecimientoMes: number;
  promedioDiario7d: number;
  promedioDiarioMes: number;
  ticketsHoy: number;
  ticketPromedio: number;
}

export interface AlmacenValorizacion {
  valorTotal: number;
  valorVigente: number;
  valorRiesgoVencimiento: number;
  porcentajeVigente: number;
  totalSkus: number;
  lotesActivos: number;
}

export interface SedeCrecimiento {
  id: string;
  nombre: string;
  codigo: string;
  periodoAnterior7d: number;
  periodoActual7d: number;
  crecimiento7dPct: number;
  periodoAnteriorMes: number;
  periodoActualMes: number;
  crecimientoMesPct: number;
  margenNetoPct: number;
}

export interface SystemAlert {
  id: string;
  severity: AlertSeverity;
  category: 'Vencimiento' | 'Stock Crítico' | 'Reposición' | 'Caja';
  title: string;
  location: string;
  detail: string;
  timeAgo: string;
  actionLabel: string;
}

export interface ProductoTopRotacion {
  id: string;
  nombre: string;
  presentacion: string;
  unidadesVendidas: number;
  ingresosGenerados: number;
  margenPct: number;
  stockRed: number;
}

export interface TramoVencimiento {
  rango: string;
  descripcion: string;
  lotes: number;
  valorSoles: number;
  porcentaje: number;
  nivel: 'critico' | 'preventivo' | 'optimo';
}
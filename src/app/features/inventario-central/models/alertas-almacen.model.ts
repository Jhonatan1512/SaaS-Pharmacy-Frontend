export type NivelCriticidadStock = 'Agotado' | 'Critico' | 'Bajo';
export type EstadoVencimientoLote = 'Vencido' | 'Critico' | 'Proximo';

export interface AlertaStockBajoCentral {
  productoId: string;
  codigoBarras: string;
  nombreComercial: string;
  presentacion: string;
  stockTotalUnidades: number;
  stockMinimoReferencial: number;
  unidadesFaltantesParaMinimo: number;
  nivelCriticidad: NivelCriticidadStock;
  cantidadLotesActivos: number;
}

export interface AlertaVencimientoCentral {
  loteId: string;
  productoId: string;
  codigoBarras: string;
  nombreComercial: string;
  codigoLote: string;
  fechaVencimiento: string;
  diasParaVencer: number;
  stockFisicoUnidades: number;
  estadoVencimiento: EstadoVencimientoLote;
}

export interface AlertasAlmacenCentralResponse {
  totalProductosStockBajo: number;
  totalLotesPorVencer: number;
  productosStockBajo: AlertaStockBajoCentral[];
  lotesPorVencer: AlertaVencimientoCentral[];
}
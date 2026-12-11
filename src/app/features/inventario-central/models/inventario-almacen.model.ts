export interface RegistroIngresoAlmacenRequest {
  codigoBarras: string;
  codigoProductoSunat: string;
  nombreComercial: string;
  principioActivo: string;
  presentacion: string;
  registroSanitario: string;
  esPsicotropico: boolean;
  tipoAfectacionIgvDefault: string;
  unidadesPorCaja: number;
  unidadesPorBlister: number;
  precioCaja: number;
  precioBlister: number;
  precioUnidad: number;
  codigoLote: string;
  fechaVencimiento: string;
  precioCostoUnitario: number;
  cantidadUnidades: number;
  stockMinimoAlmacenCentral: number;
  referenciaDocumento: string | null;
}

export interface RegistroLoteExistenteRequest {
  productoId: string;
  codigoLote: string;
  fechaVencimiento: string;
  precioCostoUnitario: number;
  cantidadUnidades: number;
  stockMinimoAlmacenCentral: number;
  referenciaDocumento: string | null;
}
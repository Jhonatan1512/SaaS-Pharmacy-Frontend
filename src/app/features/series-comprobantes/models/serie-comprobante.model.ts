export enum TipoComprobanteEnum {
  Boleta = 1,
  Factura = 2,
}

export interface CrearSerieComprobanteRequest {
  sedeId: string;
  tipoComprobante: TipoComprobanteEnum;
}
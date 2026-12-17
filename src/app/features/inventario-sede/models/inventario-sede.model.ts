export interface RegistrarInventarioSedeRequest {
  sedeId: string;
  loteId: string;
  stockFisicoUnidades: number;
  precioVentaUnidad: number;
  precioVentaBlister: number;
  precioVentaCaja: number;
}
export interface RegistrarInventarioSedeRequest {
  sedeId: string;
  loteId: string;
  stockFisicoUnidades: number;
  precioVentaUnidad: number;
  precioVentaBlister: number;
  precioVentaCaja: number;
}

export interface ActualizarPreciosInventarioSedeRequest {
  precioVentaUnidad?: number;
  precioVentaBlister?: number;
  precioVentaCaja?: number;
}
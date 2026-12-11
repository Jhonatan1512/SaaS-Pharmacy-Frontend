export interface ProductoRequest {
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
    activo: boolean;
}
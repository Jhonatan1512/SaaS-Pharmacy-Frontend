export interface UsuarioRequest {
  email: string;
  tipoDocumento: number;
  numeroDocumento: string;
  nombreCompletoRazonSocial: string;
  sedeId: string;
}

export interface UsuarioChangePassword {
  nuevaPassword: string, 
  confirmarPassword: string 
}
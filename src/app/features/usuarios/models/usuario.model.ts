export interface UsuarioRequest {
  email: string;
  tipoDocumento: number;
  numeroDoc: string;
  nombreCompletoRazonSocial: string;
  sedeId: string;
}

export interface UsuarioChangePassword {
  nuevaPassword: string, 
  confirmarPassword: string 
}
export type UserRole = 'Gerente' | 'Farmaceutico';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  expiracion?: string;
}

export interface UserSession {
  id: string;
  email: string;
  nombreCompleto: string;
  rol: UserRole;
  sedeId?: string;
  exp: number;
}
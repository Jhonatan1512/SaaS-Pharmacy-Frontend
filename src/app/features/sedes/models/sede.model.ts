export interface SedeRequest {
  nombre: string;
  direccion: string;
  departamento: string;
  provincia: string;
  distrito: string;
  ubigeo: string;
  telefono: string;
}

export interface SedeItem extends SedeRequest {
  id: string;
  ubicacionGeografica: string; 
  estado?: 'Activa' | 'Inactiva';
}
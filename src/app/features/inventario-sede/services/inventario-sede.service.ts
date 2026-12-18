import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegistrarInventarioSedeRequest, ActualizarPreciosInventarioSedeRequest } from '../models/inventario-sede.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InventarioSedeService {
  private readonly endpoint = `${environment.apiUrl}/InventarioSede`;
  private readonly http = inject(HttpClient);

  registrarInventarioSede(payload: RegistrarInventarioSedeRequest): Observable<any> {
    return this.http.post(`${this.endpoint}/crear-invetario`, payload);
  }

  listaRegistros(id: string): Observable<any>{
    return this.http.get<any>(`${this.endpoint}/lotes-sede/${id}`);
  }

  actualizarPrecios(id: string, paylod: ActualizarPreciosInventarioSedeRequest): Observable<any>{
    return this.http.patch(`${this.endpoint}/corregir-precios/${id}`, paylod);
  }
}

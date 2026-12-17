import { Injectable, inject } from '@angular/core';
import { ActualizarProductoRequest } from '../models/producto-model'; 
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/producto`

  listarProductos(): Observable<any>{
    return this.http.get(`${this.endpoint}/lista-producto`)
  }

  actualizarProducto(id: string, payload: ActualizarProductoRequest): Observable<any> {
    return this.http.put<any>(`${this.endpoint}/actualizar-producto/${id}`, payload);
  }

  desactivarProducto(id: string): Observable<any> {
    return this.http.patch<any>(`${this.endpoint}/actualizar-estado-producto/${id}`, {});
  }

  obtenerProductoPorId(id: string): Observable<any>{
    return this.http.get(`${this.endpoint}/ver-detalle/${id}`);
  }
}

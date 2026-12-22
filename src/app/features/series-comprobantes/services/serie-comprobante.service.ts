import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { CrearSerieComprobanteRequest } from '../models/serie-comprobante.model';

@Injectable({
  providedIn: 'root'
})
export class SerieComprobanteService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/SerieComprobante`

  listarPorSede(sedeId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.endpoint}/serie-sede/${sedeId}`);
  }

  crearSerie(payload: CrearSerieComprobanteRequest): Observable<any> {
    return this.http.post<any>(`${this.endpoint}/crear-serie`, payload);
  }

  modificarEstado(id: string): Observable<any>{
    return this.http.patch(`${this.endpoint}/actualizar-estado-serie/${id}`, null);
  }

}

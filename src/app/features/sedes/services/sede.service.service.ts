import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { SedeRequest } from '../models/sede.model';

@Injectable({
  providedIn: 'root'
})
export class SedeServiceService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}`;

  create(paylod: SedeRequest) : Observable<any>{
    return this.http.post( `${this.endpoint}/sede/crear`, paylod);
  }

  listSedes(): Observable<any[]>{
    return this.http.get<any[]>(`${this.endpoint}/sede/lista-sedes`);
  }

  updateSede( id: string, payload: Partial<SedeRequest>): Observable<any>{
    return this.http.put(`${this.endpoint}/sede/update-sede/${id}`, payload);
  }

  toggleEstadoSede(id: string): Observable<any>{
    return this.http.patch(`${this.endpoint}/sede/update-estado/${id}`, null);
  }

  sedesActivas(): Observable<any[]>{
    return this.http.get<any[]>(`${this.endpoint}/sede/sedes-activas`);
  }

}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoteModelRequest } from '../models/lote-model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LotesService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/lote`

  listarLotes(): Observable<any>{
    return this.http.get(`${this.endpoint}/lista-lotes`);
  }

  actualizarLote(id: string, payload: LoteModelRequest): Observable<any> {
    return this.http.patch<any>(`${this.endpoint}/actualizar-lote/${id}`, payload);
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { RegistroIngresoAlmacenRequest, RegistroLoteExistenteRequest } from '../models/inventario-almacen.model';
import { Observable } from 'rxjs';
import { AlertasAlmacenCentralResponse } from '../models/alertas-almacen.model';

@Injectable({
  providedIn: 'root'
})
export class InventarioCentralService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/almacenCentral`;

  registrarIngreso(paylod: RegistroIngresoAlmacenRequest): Observable<any>{
    return this.http.post(`${this.endpoint}/producto-con-lote`, paylod);
  }

  listaRegistros(): Observable<any>{
    return this.http.get(`${this.endpoint}/lista-productos`);
  }

  registrarLoteExistente(payload: RegistroLoteExistenteRequest): Observable<any> {
    return this.http.post(`${this.endpoint}/registrar-lote`, payload);
  }

  obtenerAlertas(diasAnticipacionVencimiento: number = 90): Observable<AlertasAlmacenCentralResponse> {
    return this.http.get<AlertasAlmacenCentralResponse>(
      `${this.endpoint}/alertas`,
      { params: { diasAnticipacionVencimiento: diasAnticipacionVencimiento.toString() } }
    );
  }

}

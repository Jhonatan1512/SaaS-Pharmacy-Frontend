import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { RegistroIngresoAlmacenRequest } from '../models/inventario-almacen.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventarioCentralService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}`;

  registrarIngreso(paylod: RegistroIngresoAlmacenRequest): Observable<any>{
    return this.http.post(`${this.endpoint}/almacenCentral/producto-con-lote`, paylod);
  }

}

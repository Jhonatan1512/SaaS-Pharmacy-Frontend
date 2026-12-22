import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CrearConfiguracion } from '../models/productoConfig-register';

@Injectable({
  providedIn: 'root'
})
export class ProductConfigServiceService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/ProductoConfig`

  registrarConfiguracion(data: CrearConfiguracion): Observable<any>{
    return this.http.post(`${this.endpoint}`,data);
  }

  listaConfiguraciones(): Observable<any>{
    return this.http.get(`${this.endpoint}/lista-configuraciones`);
  }
}

import { Injectable, inject } from '@angular/core';
import { ProductoRequest } from '../models/producto-model';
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
}

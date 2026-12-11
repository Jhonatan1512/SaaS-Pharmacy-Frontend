import { Injectable, inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class KardexService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}/kardex`;

  mostrarRegistrosKardex(): Observable<any>{
    return this.http.get(`${this.endpoint}/registros-kardex`);
  }
}

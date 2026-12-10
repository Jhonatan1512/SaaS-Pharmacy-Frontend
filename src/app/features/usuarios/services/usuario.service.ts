import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { UsuarioChangePassword, UsuarioRequest } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `${environment.apiUrl}`

  createUser(paylod: UsuarioRequest): Observable<any>{
    return this.http.post(`${this.endpoint}/user/create-user`, paylod);
  }

  getUsers(): Observable<any[]>{
    return this.http.get<any[]>(`${this.endpoint}/user/lista-personal`);
  }

  changePassword(id: string, newPassword: UsuarioChangePassword): Observable<any>{
    return this.http.patch(`${this.endpoint}/user/restablecer-password/${id}`, newPassword);
  }

  toggleEstadoUsuario(id: string): Observable<any>{
    return this.http.patch(`${this.endpoint}/user/actualiza-estado-user/${id}`, null);
  }

  updateUser(id: string, paylod: UsuarioRequest): Observable<any>{
    return this.http.patch(`${this.endpoint}/user/actualizar-datos/${id}`, paylod);
  }
}

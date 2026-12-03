import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, finalize, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, UserRole, UserSession } from '../models/auth.model';

const TOKEN_KEY = 'pharmacy_jwt_token';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = `${environment.apiUrl}/auth`;

  private readonly _token = signal<string | null>(this.getStoredToken());
  private readonly _session = signal<UserSession | null>(this.decodeToken(this._token()));

  readonly token = this._token.asReadonly();
  readonly session = this._session.asReadonly();
  readonly isAuthenticated = computed(() => {
    const current = this._session();
    if (!current) return false;
    return current.exp * 1000 > Date.now();
  });
  readonly userRole = computed<UserRole | null>(() => this._session()?.rol ?? null);
  readonly isGerente = computed(() => this.userRole() === 'Gerente');
  readonly isFarmaceutico = computed(() => this.userRole() === 'Farmaceutico');
  readonly sedeId = computed(() => this._session()?.sedeId ?? null);

  login(credentials: LoginRequest): Observable<string> {
    return this.http
      .post(`${environment.apiUrl}/auth/login`, credentials, {
        responseType: 'text',
      })
      .pipe(
        tap((rawResponse) => {
          const cleanToken = this.extractJwt(rawResponse);
          const decoded = this.decodeToken(cleanToken);
          if (!decoded) {
            throw new Error('El token recibido no tiene un formato JWT válido.');
          }
          localStorage.setItem(TOKEN_KEY, cleanToken);
          this._token.set(cleanToken);
          this._session.set(decoded);
        })
      );
  }
 
  private extractJwt(raw: string): string {
    const trimmed = raw.trim().replace(/^"|"$/g, '');
    if (trimmed.startsWith('{')) {
      const parsed = JSON.parse(trimmed);
      return parsed.token || parsed.accessToken || parsed.data?.token || '';
    }
    return trimmed;
  }

  logout(): void {
    const currentToken = this._token();

    if (!currentToken) {
      this.clearSession();
      return;
    }

    this.http
      .post(`${environment.apiUrl}/auth/logout`, {})
      .pipe(finalize(() => this.clearSession()))
      .subscribe({
        error: () => {
        },
      });
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    this._token.set(null);
    this._session.set(null);
    this.router.navigate(['/auth/login']);
  }

  private setSession(token: string): void {
    const decoded = this.decodeToken(token);
    if (!decoded) return;

    localStorage.setItem(TOKEN_KEY, token);
    this._token.set(token);
    this._session.set(decoded);
  }

  private getStoredToken(): string | null {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;

    const decoded = this.decodeToken(token);
    if (!decoded || decoded.exp * 1000 <= Date.now()) {
      localStorage.removeItem(TOKEN_KEY);
      return null;
    }
    return token;
  }

  private decodeToken(token: string | null): UserSession | null {
    if (!token) return null;
    try {
      const payloadBase64 = token.split('.')[1];
      const normalized = payloadBase64.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(normalized)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      const claims = JSON.parse(jsonPayload);

      const id =
        claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] ??
        claims['nameid'] ??
        claims['sub'] ??
        '';
      const email =
        claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] ??
        claims['email'] ??
        '';
      const rol = (
        claims['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ??
        claims['role'] ??
        'Farmaceutico'
      ) as UserRole;
      const nombreCompleto =
        claims['NombreCompleto'] ??
        claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] ??
        email;
      const sedeId = claims['SedeId'] || undefined;

      return { id, email, nombreCompleto, rol, sedeId, exp: claims.exp };
    } catch {
      return null;
    }
  }
}
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthStore } from '../../../core/auth/auth.store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css', 
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly showPassword = signal(false);
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [true],
  });

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    if (!params.has('state') || !params.has('client')) {
      const statePayload = btoa(JSON.stringify({ returnUrl: '/dashboard', ts: Date.now() }))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
      const nonce = crypto.randomUUID
        ? crypto.randomUUID().replace(/-/g, '')
        : Date.now().toString(36);

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          state: statePayload,
          client: 'pharmacy-system-web',
          returnUrl: '/dashboard',
          nonce,
        },
        replaceUrl: true,
      });
    }
  }

  togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    const { email, password } = this.loginForm.getRawValue();

    this.authStore.login({ email, password }).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.router.navigateByUrl(this.resolveReturnUrl(), { replaceUrl: true });
      },
      error: (err: HttpErrorResponse) => {
        this.isSubmitting.set(false);
        if (err.status === 401 || err.status === 400) {
          this.errorMessage.set(
            err.error?.message || 'Credenciales incorrectas. Verifica tu correo y contraseña.'
          );
        } else if (err.status === 0) {
          this.errorMessage.set('No se pudo conectar con el servidor API.');
        } else {
          this.errorMessage.set('Error inesperado al iniciar sesión.');
        }
      },
    });
  }

  private resolveReturnUrl(): string {
    const queryReturn = this.route.snapshot.queryParamMap.get('returnUrl');
    if (queryReturn && queryReturn.startsWith('/')) {
      return queryReturn;
    }

    const encodedState = this.route.snapshot.queryParamMap.get('state');
    if (encodedState) {
      try {
        const normalized = encodedState.replace(/-/g, '+').replace(/_/g, '/');
        const parsed = JSON.parse(atob(normalized));
        if (parsed?.returnUrl && String(parsed.returnUrl).startsWith('/')) {
          return parsed.returnUrl;
        }
      } catch {
      }
    }

    return '/dashboard';
  }
}
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../auth/auth.store';

export const authGuard: CanActivateFn = (_route, state) => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  if (authStore.isAuthenticated()) {
    return true;
  }

  const returnUrl = state.url && state.url !== '/auth/login' ? state.url : '/dashboard';
  const statePayload = btoa(
    JSON.stringify({
      returnUrl,
      ts: Date.now(),
    })
  )
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const nonce = crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '') : Date.now().toString(36);

  return router.createUrlTree(['/auth/login'], {
    queryParams: {
      state: statePayload,
      client: 'pharmacy-system-web',
      returnUrl,
      nonce,
    },
  });
};
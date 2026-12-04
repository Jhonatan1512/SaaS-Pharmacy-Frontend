import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { GerenteDashboardComponent } from './features/dashboard/gerente-dashboard/gerente-dashboard.component';
import { SedesListComponent } from './features/sedes/sedes-list/sedes-list.component';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'auth/login',
    canActivate: [guestGuard],
    component: LoginComponent,
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        canActivate: [authGuard, roleGuard],
        data: { roles: ['Gerente', 'Farmaceutico'] },
        component: GerenteDashboardComponent,
      },
      {
        path: 'sedes',
        canActivate: [authGuard, roleGuard],
        data: { roles : ['Gerente', 'Farmaceutico']},
        component: SedesListComponent
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
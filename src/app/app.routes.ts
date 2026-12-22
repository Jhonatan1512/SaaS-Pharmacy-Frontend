import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { GerenteDashboardComponent } from './features/dashboard/gerente-dashboard/gerente-dashboard.component';
import { SedesListComponent } from './features/sedes/sedes-list/sedes-list.component';
import { UsuariosListComponent } from './features/usuarios/usuarios-list/usuarios-list.component';
import { KardexListComponent } from './features/kardex/kardex-list/kardex-list.component';
import { LotesListComponent } from './features/lotes/lotes-list/lotes-list.component';
import { InventarioCentralListComponent } from './features/inventario-central/inventario-central-list/inventario-central-list.component';
import { ProductosListComponent } from './features/productos/productos-list/productos-list.component';
import { InventarioSedeListComponent } from './features/inventario-sede/inventario-sede-list/inventario-sede-list.component';
import { SerieComprobantesListComponent } from './features/series-comprobantes/serie-comprobantes-list/serie-comprobantes-list.component';
import { ProductosConfigListComponent } from './features/productos-config/productos-config-list/productos-config-list.component';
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
        path: 'usuarios',
        canActivate: [authGuard, roleGuard],
        data: { roles : ['Gerente', 'Farmaceutico']},
        component: UsuariosListComponent
      },
      {
        path: 'productos',
        canActivate: [authGuard, roleGuard],
        data: { roles : ['Gerente', 'Farmaceutico']},
        component: ProductosListComponent
      },
      {
        path: 'inventario-central',
        canActivate: [authGuard, roleGuard],
        data: { roles : ['Gerente']},
        component: InventarioCentralListComponent
      },
      {
        path: 'lotes',
        canActivate: [authGuard, roleGuard],
        data: { roles : ['Gerente']},
        component: LotesListComponent
      },
      {
        path: 'kardex',
        canActivate: [authGuard, roleGuard],
        data: { roles : ['Gerente']},
        component: KardexListComponent
      },
      {
        path: 'reposiciones',
        canActivate: [authGuard, roleGuard],
        data: {roles : ['Gerente', 'Farmaceutico']},
        component: InventarioSedeListComponent
      },
      {
        path: 'series',
        canActivate: [authGuard, roleGuard],
        data: {roles: ['Gerente']},
        component: SerieComprobantesListComponent
      },
      {
        path: 'productos-config',
        canActivate: [authGuard, roleGuard],
        data: {roles: ['Gerente']},
        component: ProductosConfigListComponent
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
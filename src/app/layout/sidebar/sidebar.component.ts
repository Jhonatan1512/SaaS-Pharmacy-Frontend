import { Component, computed, inject, input, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthStore } from '../../core/auth/auth.store';
import { UserRole } from '../../core/models/auth.model';

interface NavSubItem {
  label: string;
  icon: string;
  route: string;
  badge?: string;
  roles: UserRole[];
}

interface NavCategory {
  id: string;
  title: string;
  icon: string;
  roles: UserRole[];
  items: NavSubItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  readonly authStore = inject(AuthStore);
  readonly collapsed = input<boolean>(false);
  readonly toggleCollapse = output<void>();

  readonly openCategories = signal<Record<string, boolean>>({
    operaciones: true,
    inventario: true,
    red: true,
    admin: false,
  });

  private readonly categories: NavCategory[] = [
    {
      id: 'operaciones',
      title: 'Operaciones & Ventas',
      icon: 'point_of_sale',
      roles: ['Gerente', 'Farmaceutico'],
      items: [
        { label: 'Panel Principal', icon: 'dashboard', route: '/dashboard', roles: ['Gerente', 'Farmaceutico'] },
        { label: 'Punto de Venta (POS)', icon: 'shopping_cart_checkout', route: '/pos-ventas', roles: ['Farmaceutico'] },
        { label: 'Clientes y Pacientes', icon: 'groups', route: '/clientes', roles: ['Gerente', 'Farmaceutico'] },
      ],
    },
    {
      id: 'inventario',
      title: 'Catálogo e Inventario',
      icon: 'inventory_2',
      roles: ['Gerente', 'Farmaceutico'],
      items: [
        { label: 'Productos', icon: 'inventory_2', route: '/productos', roles: ['Gerente', 'Farmaceutico'] },
        { label: 'Almacén Central', icon: 'warehouse', route: '/inventario-central', badge: '', roles: ['Gerente'] },
        {label: 'Lotes', icon: 'layers', route: '/lotes', badge: '', roles: ['Gerente']},
        { label: 'Kardex de Movimientos', icon: 'receipt_long', route: '/kardex', roles: ['Gerente'] },
        { label: 'Configuración Productos', icon: 'category', route: '/productos-config', roles: ['Gerente'] },
      ],
    }, 
    {
      id: 'red',
      title: 'Sedes y Abastecimiento',
      icon: 'storefront',
      roles: ['Gerente', 'Farmaceutico'],
      items: [ 
        { label: 'Gestión de Sedes', icon: 'apartment', route: '/sedes', roles: ['Gerente'] },
        { label: 'Reposiciones', icon: 'swap_horiz', route: '/reposiciones', badge: '', roles: ['Gerente', 'Farmaceutico'] },
        { label: 'Comprobantes Sede', icon: 'receipt_long', route: '/series', badge: '', roles: ['Gerente']},
      ],
    },
    {
      id: 'admin',
      title: 'Administración de Personal',
      icon: 'admin_panel_settings',
      roles: ['Gerente'],
      items: [
        { label: 'Usuarios y Roles', icon: 'badge', route: '/usuarios', roles: ['Gerente'] },
      ],
    },
  ];

  readonly visibleCategories = computed(() => {
    const role = this.authStore.userRole() ?? 'Gerente';
    return this.categories
      .filter((cat) => cat.roles.includes(role))
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => item.roles.includes(role)),
      }))
      .filter((cat) => cat.items.length > 0);
  });

  toggleCategory(categoryId: string): void {
    if (this.collapsed()) {
      this.toggleCollapse.emit();
      this.openCategories.update((state) => ({ ...state, [categoryId]: true }));
      return;
    }
    this.openCategories.update((state) => ({
      ...state,
      [categoryId]: !state[categoryId],
    }));
  }
}

import { Component, computed, signal } from '@angular/core';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';
import { SedeFormModalComponent } from '../components/sede-form-modal/sede-form-modal.component';
import { SedeItem, SedeRequest } from '../models/sede.model';

@Component({
  selector: 'app-sedes-list',
  standalone: true, 
  imports: [DataTableComponent, SedeFormModalComponent],
  templateUrl: './sedes-list.component.html',
  styleUrl: './sedes-list.component.css',
}) 
export class SedesListComponent {
  readonly statusFilter = signal<'Todas' | 'Activa' | 'Inactiva'>('Todas');
  readonly isModalOpen = signal(false);
  readonly selectedSede = signal<SedeItem | null>(null);

  readonly sedes = signal<SedeItem[]>([
    {
      id: '11111111-1111-1111-1111-111111111101',
      nombre: 'Sede Central - Trujillo',
      direccion: 'Jr. Pizarro 542, Centro Histórico',
      departamento: 'La Libertad',
      provincia: 'Trujillo',
      distrito: 'Trujillo',
      ubigeo: '130101',
      telefono: '(044) 241-890',
      ubicacionGeografica: 'La Libertad / Trujillo / Trujillo',
      estado: 'Activa',
    },
    {
      id: '11111111-1111-1111-1111-111111111102',
      nombre: 'Sede Av. España',
      direccion: 'Av. España 1280, Frente a Plazuela',
      departamento: 'La Libertad',
      provincia: 'Trujillo',
      distrito: 'Trujillo',
      ubigeo: '130101',
      telefono: '(044) 295-412',
      ubicacionGeografica: 'La Libertad / Trujillo / Trujillo',
      estado: 'Activa',
    },
    {
      id: '11111111-1111-1111-1111-111111111103',
      nombre: 'Sede Víctor Larco',
      direccion: 'Av. Larco 945, Urb. Vista Alegre',
      departamento: 'La Libertad',
      provincia: 'Trujillo',
      distrito: 'Víctor Larco Herrera',
      ubigeo: '130111',
      telefono: '(044) 482-110',
      ubicacionGeografica: 'La Libertad / Trujillo / Víctor Larco Herrera',
      estado: 'Activa',
    },
    {
      id: '11111111-1111-1111-1111-111111111104',
      nombre: 'Sede Huanchaco',
      direccion: 'Av. La Rivera 310, Sector El Boquerón',
      departamento: 'La Libertad',
      provincia: 'Trujillo',
      distrito: 'Huanchaco',
      ubigeo: '130104',
      telefono: '(044) 461-320',
      ubicacionGeografica: 'La Libertad / Trujillo / Huanchaco',
      estado: 'Inactiva',
    },
  ]);

  readonly columns: TableColumn<SedeItem>[] = [
    { key: 'ubigeo', label: 'Ubigeo', type: 'code', width: '105px' },
    { key: 'nombre', label: 'Sucursal', type: 'stack', subKey: 'direccion' },
    { key: 'distrito', label: 'Jurisdicción', type: 'stack', subKey: 'ubicacionGeografica' },
    { key: 'telefono', label: 'Teléfono', type: 'text', width: '150px' },
    {
      key: 'estado',
      label: 'Estado',
      type: 'badge',
      width: '130px',
      badgeMap: {
        Activa: { label: 'Operativa', tone: 'success' },
        Inactiva: { label: 'Inactiva', tone: 'neutral' },
      },
    },
  ];

  readonly actions: TableAction<SedeItem>[] = [
    { id: 'view', label: 'Ver ficha de sede', icon: 'open_in_new', tone: 'primary' },
    { id: 'edit', label: 'Editar datos', icon: 'edit', tone: 'neutral' },
    { id: 'toggle', label: 'Cambiar disponibilidad', icon: 'block', tone: 'danger' },
  ];

  readonly totalActivas = computed(
    () => this.sedes().filter((s) => s.estado === 'Activa').length
  );

  readonly filteredSedes = computed(() => {
    const filter = this.statusFilter();
    if (filter === 'Todas') return this.sedes();
    return this.sedes().filter((s) => s.estado === filter);
  });

  setStatusFilter(status: 'Todas' | 'Activa' | 'Inactiva'): void {
    this.statusFilter.set(status);
  }

  onNewSede(): void {
    this.selectedSede.set(null);
    this.isModalOpen.set(true);
  }

  onCloseModal(): void {
    this.isModalOpen.set(false);
    this.selectedSede.set(null);
  }

  onSaveSede(payload: SedeRequest): void {
    const editing = this.selectedSede();
    const ubicacionGeografica = `${payload.departamento} / ${payload.provincia} / ${payload.distrito}`;

    if (editing) {
      this.sedes.update((list) =>
        list.map((item) =>
          item.id === editing.id
            ? { ...item, ...payload, ubicacionGeografica }
            : item
        )
      );
    } else {
      const nuevaSede: SedeItem = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        ...payload,
        ubicacionGeografica,
        estado: 'Activa',
      };
      this.sedes.update((list) => [nuevaSede, ...list]);
    }

    this.onCloseModal();
  }

  onTableAction(event: { actionId: string; row: SedeItem }): void {
    if (event.actionId === 'edit') {
      this.selectedSede.set(event.row);
      this.isModalOpen.set(true);
    }
  }
}
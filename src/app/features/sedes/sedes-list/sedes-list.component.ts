import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { TableAction, TableColumn } from '../../../shared/components/data-table/data-table.model';
import { SedeFormModalComponent } from '../components/sede-form-modal/sede-form-modal.component';
import { SedeServiceService } from '../services/sede.service.service';

@Component({
  selector: 'app-sedes-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, SedeFormModalComponent],
  templateUrl: './sedes-list.component.html',
  styleUrl: './sedes-list.component.css',
})
export class SedesListComponent implements OnInit {
  private sedesService = inject(SedeServiceService);

  listaSedes: any[] = [];
  filtroEstado: 'Todas' | 'Activa' | 'Inactiva' = 'Todas';
  isModalOpenAgregar: boolean = false;
  sedeSeleccionadaParaEditar: any = null;

  columns: TableColumn[] = [
    { key: 'ubigeo', label: 'Ubigeo', type: 'code', width: '105px' },
    { key: 'nombre', label: 'Sucursal', type: 'stack', subKey: 'direccion' },
    { key: 'distrito', label: 'Jurisdicción', type: 'stack', subKey: 'ubicacionGeografica' },
    { key: 'telefono', label: 'Teléfono', type: 'text', width: '150px' },
    {
      key: 'estadoTexto',
      label: 'Estado',
      type: 'badge',
      width: '130px',
      badgeMap: {
        Activa: { label: 'Operativa', tone: 'success' },
        Inactiva: { label: 'Inactiva', tone: 'neutral' },
      },
    },    
  ];

  actions: TableAction[] = [
    { id: 'edit', label: 'Editar sede', icon: 'edit', tone: 'neutral' },
    { id: 'toggle', label: 'Cambiar disponibilidad', icon: 'block', tone: 'danger' },
  ];

  ngOnInit(): void {
    this.obtenerSedes();
  }

  obtenerSedes(): void {
    this.sedesService.listSedes().subscribe({
      next: (data) => {
        this.listaSedes = data.map((s) => ({
          ...s,
          ubicacionGeografica: `${s.departamento} / ${s.provincia} / ${s.distrito}`,
          estadoTexto: s.activo === false ? 'Inactiva' : 'Activa',
        }));
      },
      error: (err) => {
        console.error('Error al cargar las sedes:', err);
      },
    });
  }

  get sedesFiltradas(): any[] {
    if (this.filtroEstado === 'Todas') return this.listaSedes;
    return this.listaSedes.filter((s) => s.estadoTexto === this.filtroEstado);
  }

  get totalActivas(): number {
    return this.listaSedes.filter((s) => s.estadoTexto === 'Activa').length;
  }

  abrirModal(): void {
    this.sedeSeleccionadaParaEditar = null;
    this.isModalOpenAgregar = true;
  }

  abrirModalEditar(sede: any): void {
    this.sedeSeleccionadaParaEditar = sede;
    this.isModalOpenAgregar = true;
  }

  onSedeCreada(): void {
    this.isModalOpenAgregar = false;
    this.obtenerSedes();
  }

  onTableAction(event: { actionId: string; row: any }): void {
    if (event.actionId === 'edit') {
      this.abrirModalEditar(event.row);
    }
  }
}
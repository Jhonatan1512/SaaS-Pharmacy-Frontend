import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { SedeFormModalComponent } from '../components/sede-form-modal/sede-form-modal.component';
import { ConfirmDialogService } from '../../../core/services/confirm-dialog.service';
import { SedeServiceService } from '../services/sede.service.service';
import { SEDE_SEARCHABLE_KEYS, SEDE_TABLE_ACTIONS, SEDE_TABLE_COLUMNS } from '../config/sede-table.config';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-sedes-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, SedeFormModalComponent],
  templateUrl: './sedes-list.component.html',
  styleUrl: './sedes-list.component.css',
})  
export class SedesListComponent implements OnInit {
  private sedesService = inject(SedeServiceService);
  private confirmDialog = inject(ConfirmDialogService);
  private toast = inject(ToastService);

  readonly columns = SEDE_TABLE_COLUMNS;
  readonly actions = SEDE_TABLE_ACTIONS;
  readonly searchableKeys = SEDE_SEARCHABLE_KEYS;

  listaSedes: any[] = []; 
  filtroEstado: 'Todas' | 'Activa' | 'Inactiva' = 'Todas';
  isModalOpenAgregar: boolean = false;
  sedeSeleccionadaParaEditar: any = null;

  ngOnInit(): void {
    this.obtenerSedes();
  }

  obtenerSedes(): void {
    this.sedesService.listSedes().subscribe({
      next: (data) => {
        this.listaSedes = data.map((s) => ({
          ...s,
          ubicacionGeografica: `${s.departamento} / ${s.provincia} / ${s.distrito}`,
          estadoTexto: s.activa === false ? 'Inactiva' : 'Activa',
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
    } else if (event.actionId === 'toggle'){
      this.confirmarCambioEstado(event.row);
    }
  }

  async confirmarCambioEstado(sede: any): Promise<void> {
    const estaActiva = sede.estadoTexto === 'Activa';

    const confirmado = await this.confirmDialog.confirm({
      title: estaActiva ? 'Desactivar sucursal' : 'Activar sucursal',
      message: estaActiva
        ? `¿Estás seguro de desactivar "${sede.nombre}"? Dejará de estar disponible para operaciones y ventas.`
        : `¿Deseas volver a activar "${sede.nombre}" para habilitar sus operaciones?`,
      confirmLabel: estaActiva ? 'Sí, desactivar' : 'Sí, activar',
      tone: estaActiva ? 'danger' : 'primary',
      icon: estaActiva ? 'block' : 'check_circle',
    });

    if (!confirmado) return;

    this.sedesService.toggleEstadoSede(sede.id).subscribe({
      next: () => {
        this.toast.success(
          estaActiva ? 'Sucursal desactivada' : 'Sucursal activada',
          `La sede "${sede.nombre}" ahora figura como ${estaActiva ? 'Inactiva' : 'Operativa'}.`
        );
        this.obtenerSedes();
      },
      error: (err) => {
        this.toast.error(
          'No se pudo cambiar el estado',
          err.error?.message || 'Ocurrió un error al actualizar la disponibilidad de la sede.'
        );
      },
    });
  }
}
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { SedeServiceService } from '../../sedes/services/sede.service.service';
import { SerieComprobanteService } from '../services/serie-comprobante.service';
import { SerieComprobantesRegisterModelComponent } from '../components/serie-comprobantes-register-model/serie-comprobantes-register-model.component';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmDialogService } from '../../../core/services/confirm-dialog.service';
import {
  SERIE_COMPROBANTE_COLUMNS,
  SERIE_COMPROBANTE_ACTIONS,
  SERIE_COMPROBANTE_SEARCHABLE_KEYS,
} from '../config/serie-comprobante-table.config'

@Component({
  selector: 'app-serie-comprobantes-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, SerieComprobantesRegisterModelComponent],
  templateUrl: './serie-comprobantes-list.component.html',
  styleUrl: './serie-comprobantes-list.component.css' 
})
export class SerieComprobantesListComponent implements OnInit {
  readonly columns = SERIE_COMPROBANTE_COLUMNS;
  readonly actions = SERIE_COMPROBANTE_ACTIONS;
  readonly searchableKeys = SERIE_COMPROBANTE_SEARCHABLE_KEYS;

  private readonly sedeService = inject(SedeServiceService);
  private readonly serieService = inject(SerieComprobanteService);
  private readonly toast = inject(ToastService);
  private readonly confirmDialog = inject(ConfirmDialogService);

  filtroSede = '';
  isModalCrearOpen = false;

  listaSedes: any[] = [];
  listaSeries: any[] = [];
             
  ngOnInit(): void {
    this.obtenerSedes();
  }

  obtenerSedes(): void {
    this.sedeService.listSedes().subscribe({
      next: (data) => {
        this.listaSedes = data;

        if (data.length > 0 && !this.filtroSede) {
          this.filtroSede = data[0].nombre;
        }

        this.cargarSeries();
      },
      error: () => {
        this.toast.error('Error', 'No se pudieron cargar las sedes.');
      },
    });
  }

  cargarSeries(): void {
    const sedeSeleccionada = this.listaSedes.find((s) => s.nombre === this.filtroSede);
    if (!sedeSeleccionada) {
      this.listaSeries = [];
      return;
    }

    this.serieService.listarPorSede(sedeSeleccionada.id).subscribe({
      next: (data) => {
        this.listaSeries = data.map((item) => ({
          ...item,
          activo: item.activo ? 'Activo' : 'Inactivo',
        }));
      }, 
    });
  }

  seleccionarSedeFiltro(nombreSede: string): void {
    if (this.filtroSede === nombreSede) return;
    this.filtroSede = nombreSede;
    this.cargarSeries();
  }

  abrirModalCrear(): void {
    this.isModalCrearOpen = true;
  }

  cerrarModalCrear(): void {
    this.isModalCrearOpen = false;
  }

  onSerieCreada(): void {
    this.isModalCrearOpen = false;
    this.cargarSeries();
  }

  onTableAction(event: { actionId: string; row: any }): void {
    if (event.actionId === 'toggle') {
      this.confirmarCambioEstado(event.row);
    }
  }

  async confirmarCambioEstado(serie: any): Promise<void> {
    const estaActivo = serie.activo === 'Activo';

    const confirmado = await this.confirmDialog.confirm({
      title: estaActivo ? 'Desactivar producto' : 'Activar producto',
      message: estaActivo
        ? `¿Estás seguro de desactivar la "${serie.tipoComprobanteNombre}"? Dejará de estar disponible para nuevos ingresos y ventas.`
        : `¿Deseas volver a activar la "${serie.tipoComprobanteNombre}" para habilitar su disponibilidad?`,
      confirmLabel: estaActivo ? 'Sí, desactivar' : 'Sí, activar',
      tone: estaActivo ? 'danger' : 'primary',
      icon: estaActivo ? 'block' : 'check_circle',
    });

    if (!confirmado) return;

    this.serieService.modificarEstado(serie.id).subscribe({
      next: () => {
        this.toast.success(
          estaActivo ? 'Serie desactivad' : 'Serie activada',
          `La serie ahora figura como ${estaActivo ? 'Inactivo' : 'Activo'}.`
        );
        this.cargarSeries();
      },
      error: (err) => {
        this.toast.error(
          'No se pudo cambiar el estado',
          err.error?.message || 'Ocurrió un error al actualizar la disponibilidad del producto.'
        );
      },
    });
  }

}

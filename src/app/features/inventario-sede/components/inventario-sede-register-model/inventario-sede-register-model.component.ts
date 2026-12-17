import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormModalShellComponent } from '../../../../shared/components/form-modal-shell/form-modal-shell.component';
import { SedeServiceService } from '../../../sedes/services/sede.service.service';
import { InventarioCentralService } from '../../../inventario-central/services/inventario-central.service';
import { InventarioSedeService } from '../../services/inventario-sede.service';
import { ToastService } from '../../../../core/services/toast.service';
import { AlertasAlmacenStore } from '../../../inventario-central/services/alertas-almacen.store';

@Component({
  selector: 'app-inventario-sede-register-model',
  standalone: true,
  imports: [CommonModule, FormsModule, FormModalShellComponent],
  templateUrl: './inventario-sede-register-model.component.html',
  styleUrl: './inventario-sede-register-model.component.css',
})
export class InventarioSedeRegisterModelComponent {
  private readonly sedeService = inject(SedeServiceService);
  private readonly inventarioCentral = inject(InventarioCentralService);
  private readonly inventarioSedeService = inject(InventarioSedeService);
  private readonly toast = inject(ToastService);
  private readonly alertasStore = inject(AlertasAlmacenStore);

  @Output() closeModal = new EventEmitter<void>();
  @Output() inventarioRegistrado = new EventEmitter<void>();

  isSaving = false;
 
  sede: any = null;
  lote: any = null;

  busquedaSede = '';
  resultadosSede: any[] = [];
  isBuscandoSede = false;
  mostrarResultadosSede = false;

  busquedaLote = '';
  resultadosLote: any[] = [];
  isBuscandoLote = false;
  mostrarResultadosLote = false;

  form = { stockFisicoUnidades: 0, precioVentaUnidad: 0, precioVentaBlister: 0, precioVentaCaja: 0 };

  buscarSedes(): void {
    const q = this.busquedaSede.trim().toLowerCase();
    this.isBuscandoSede = true;
    this.mostrarResultadosSede = true;

    this.sedeService.listSedes().subscribe({
      next: (data: any[]) => {
        this.resultadosSede = data.filter(s => s.activa !== false && (!q || s.nombre?.toLowerCase().includes(q)));
        this.isBuscandoSede = false;
      },
      error: () => {
        this.isBuscandoSede = false;
        this.toast.error('Error', 'No se pudo buscar la sede.');
      },
    });
  }

  buscarLotes(): void {
    const q = this.busquedaLote.trim().toLowerCase();
    this.isBuscandoLote = true;
    this.mostrarResultadosLote = true;

    this.inventarioCentral.listaRegistros().subscribe({
      next: (data: any[]) => {
        this.resultadosLote = data.filter(i => {
          if (!q) return true;
          return `${i.codigoLote} ${i.nombreComercial ?? i.nombreProducto}`.toLowerCase().includes(q);
        });
        this.isBuscandoLote = false;
      },
      error: () => {
        this.isBuscandoLote = false;
        this.toast.error('Error', 'No se pudo buscar los lotes.');
      },
    });
  }

  seleccionarSede(sede: any): void {
    this.sede = sede;
    this.mostrarResultadosSede = false;
  }

  seleccionarLote(lote: any): void {
    this.lote = lote;
    this.mostrarResultadosLote = false;
    this.form = {
      stockFisicoUnidades: 0,
      precioVentaUnidad: Number(lote.precioVentaUnidad ?? lote.precioUnidad ?? 0),
      precioVentaBlister: Number(lote.precioVentaBlister ?? lote.precioBlister ?? 0),
      precioVentaCaja: Number(lote.precioVentaCaja ?? lote.precioCaja ?? 0),
    };
  }

  limpiarLote(): void {
    this.lote = null;
    this.busquedaLote = '';
    this.form = { stockFisicoUnidades: 0, precioVentaUnidad: 0, precioVentaBlister: 0, precioVentaCaja: 0 };
  }

  guardar(): void {
    if (!this.sede || !this.lote) {
      this.toast.warning('Datos incompletos', 'Selecciona una sede y un lote.');
      return;
    }

    if (this.form.stockFisicoUnidades <= 0) {
      this.toast.warning('Cantidad inválida', 'El stock a transferir debe ser mayor a 0.');
      return;
    }

    const stockMax = Number(this.lote.stockFisicoUnidades ?? Infinity);
    if (this.form.stockFisicoUnidades > stockMax) {
      this.toast.warning('Stock insuficiente', `Solo hay ${stockMax} unidades disponibles.`);
      return;
    }

    this.isSaving = true;
    this.inventarioSedeService.registrarInventarioSede({
      sedeId: this.sede.id,
      loteId: this.lote.loteId ?? this.lote.id,
      stockFisicoUnidades: Number(this.form.stockFisicoUnidades),
      precioVentaUnidad: Number(this.form.precioVentaUnidad),
      precioVentaBlister: Number(this.form.precioVentaBlister),
      precioVentaCaja: Number(this.form.precioVentaCaja),
    }).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.success('Inventario registrado', `Se derivaron ${this.form.stockFisicoUnidades} unidades a ${this.sede.nombre}.`);
        this.alertasStore.cargarAlertas();
        this.inventarioRegistrado.emit();
      },
      error: (err) => {
        this.isSaving = false;
        this.toast.error('Error al registrar', err?.error?.message || 'No se pudo registrar el inventario.');
      },
    });
  }
}
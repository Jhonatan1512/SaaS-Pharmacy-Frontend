import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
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
export class InventarioSedeRegisterModelComponent implements OnInit {
  private readonly sedeService = inject(SedeServiceService);
  private readonly inventarioCentral = inject(InventarioCentralService);
  private readonly inventarioSedeService = inject(InventarioSedeService);
  private readonly toast = inject(ToastService);
  private readonly alertasStore = inject(AlertasAlmacenStore);

  @Input() sedePreseleccionada: any | null = null;
  @Output() closeModal = new EventEmitter<void>();
  @Output() inventarioRegistrado = new EventEmitter<void>();

  isSaving = false;

  sedeSeleccionada: any | null = null;
  busquedaSede = '';
  resultadosSede: any[] = [];
  isBuscandoSede = false;
  mostrarResultadosSede = false;

  loteSeleccionado: any | null = null;
  busquedaLote = '';
  resultadosLote: any[] = [];
  isBuscandoLote = false;
  mostrarResultadosLote = false;

  form = {
    stockFisicoUnidades: 0,
    precioVentaUnidad: 0,
    precioVentaBlister: 0,
    precioVentaCaja: 0,
  };

  ngOnInit(): void {
    if (this.sedePreseleccionada) {
      this.sedeSeleccionada = this.sedePreseleccionada;
      this.busquedaSede = this.sedePreseleccionada.nombre;
    }
  }

  get nombreProductoLote(): string {
    return (
      this.loteSeleccionado?.nombreComercial ??
      this.loteSeleccionado?.nombreProducto ??
      this.loteSeleccionado?.lote?.producto?.nombreComercial ??
      ''
    );
  }

  get stockDisponibleLote(): number | null {
    const stock =
      this.loteSeleccionado?.stockFisicoUnidades ??
      this.loteSeleccionado?.stockActualUnidades ??
      this.loteSeleccionado?.lote?.cantidadInicialUnidades;
    return stock !== undefined && stock !== null ? Number(stock) : null;
  }

  get precioUnidadRef(): number | null {
    const precio =
      this.loteSeleccionado?.precioVentaUnidad ??
      this.loteSeleccionado?.precioUnidad ??
      this.loteSeleccionado?.lote?.producto?.precioUnidad;
    return precio !== undefined && precio !== null ? Number(precio) : null;
  }

  get precioBlisterRef(): number | null {
    const precio =
      this.loteSeleccionado?.precioVentaBlister ??
      this.loteSeleccionado?.precioBlister ??
      this.loteSeleccionado?.lote?.producto?.precioBlister;
    return precio !== undefined && precio !== null ? Number(precio) : null;
  }

  get precioCajaRef(): number | null {
    const precio =
      this.loteSeleccionado?.precioVentaCaja ??
      this.loteSeleccionado?.precioCaja ??
      this.loteSeleccionado?.lote?.producto?.precioCaja;
    return precio !== undefined && precio !== null ? Number(precio) : null;
  }

  buscarSedes(): void {
    const termino = this.busquedaSede.trim().toLowerCase();
    this.isBuscandoSede = true;
    this.mostrarResultadosSede = true;

    this.sedeService.listSedes().subscribe({
      next: (data: any[]) => {
        this.resultadosSede = data
          .filter((s) => s.activa !== false)
          .filter((s) => !termino || s.nombre?.toLowerCase().includes(termino));
        this.isBuscandoSede = false;
      },
      error: () => {
        this.isBuscandoSede = false;
        this.toast.error('Error', 'No se pudo buscar la sede.');
      },
    });
  }

  seleccionarSede(sede: any): void {
    this.sedeSeleccionada = sede;
    this.busquedaSede = sede.nombre;
    this.mostrarResultadosSede = false;
  }

  limpiarSede(): void {
    this.sedeSeleccionada = null;
    this.busquedaSede = '';
    this.resultadosSede = [];
    this.mostrarResultadosSede = false;
  }

  buscarLotes(): void {
    const termino = this.busquedaLote.trim().toLowerCase();
    this.isBuscandoLote = true;
    this.mostrarResultadosLote = true;

    this.inventarioCentral.listaRegistros().subscribe({
      next: (data: any[]) => {
        this.resultadosLote = data.filter((item) => {
          if (!termino) return true;
          const codigo = String(item.codigoLote ?? item.lote?.codigoLote ?? '').toLowerCase();
          const producto = String(
            item.nombreComercial ??
            item.nombreProducto ??
            item.lote?.producto?.nombreComercial ??
            ''
          ).toLowerCase();
          return codigo.includes(termino) || producto.includes(termino);
        });
        this.isBuscandoLote = false;
      },
      error: () => {
        this.isBuscandoLote = false;
        this.toast.error('Error', 'No se pudo buscar los lotes disponibles en Almacén Central.');
      },
    });
  }

  seleccionarLote(lote: any): void {
    this.loteSeleccionado = lote;
    const codigo = lote.codigoLote ?? lote.lote?.codigoLote ?? '';
    this.busquedaLote = `${codigo} — ${this.nombreProductoLote}`;
    this.mostrarResultadosLote = false;

    this.form.precioVentaUnidad = this.precioUnidadRef ?? 0;
    this.form.precioVentaBlister = this.precioBlisterRef ?? 0;
    this.form.precioVentaCaja = this.precioCajaRef ?? 0;
  }

  limpiarLote(): void {
    this.loteSeleccionado = null;
    this.busquedaLote = '';
    this.resultadosLote = [];
    this.mostrarResultadosLote = false;
    this.form.stockFisicoUnidades = 0;
    this.form.precioVentaUnidad = 0;
    this.form.precioVentaBlister = 0;
    this.form.precioVentaCaja = 0;
  }

  guardar(): void {
    if (!this.sedeSeleccionada) {
      this.toast.warning('Sede requerida', 'Busca y selecciona la sede de destino.');
      return;
    }

    if (!this.loteSeleccionado) {
      this.toast.warning('Lote requerido', 'Busca y selecciona el lote a transferir.');
      return;
    }

    if (this.form.stockFisicoUnidades <= 0) {
      this.toast.warning('Cantidad inválida', 'El stock a transferir debe ser mayor a 0.');
      return;
    }

    if (this.stockDisponibleLote !== null && this.form.stockFisicoUnidades > this.stockDisponibleLote) {
      this.toast.warning(
        'Stock insuficiente',
        `El lote solo cuenta con ${this.stockDisponibleLote} unidades disponibles en Almacén Central.`
      );
      return;
    } 

    const payload = {
      sedeId: this.sedeSeleccionada.id,
      loteId: this.loteSeleccionado.loteId ?? this.loteSeleccionado.lote?.id ?? this.loteSeleccionado.id,
      stockFisicoUnidades: Number(this.form.stockFisicoUnidades),
      precioVentaUnidad: Number(this.form.precioVentaUnidad),
      precioVentaBlister: Number(this.form.precioVentaBlister),
      precioVentaCaja: Number(this.form.precioVentaCaja),
    };

    this.isSaving = true;
    this.inventarioSedeService.registrarInventarioSede(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.success(
          'Inventario registrado',
          `Se derivaron ${payload.stockFisicoUnidades} unidades a ${this.sedeSeleccionada.nombre}.`
        );
        this.alertasStore.cargarAlertas();
        this.inventarioRegistrado.emit();
      }, 
      error: (err) => {
        this.isSaving = false;
        const msg = err?.error?.message || 'No se pudo registrar el inventario en la sede.';
        this.toast.error('Error al registrar', msg);
      },
    });
  }
}
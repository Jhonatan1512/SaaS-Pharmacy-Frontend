import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormModalShellComponent } from '../../../../shared/components/form-modal-shell/form-modal-shell.component';
import { SedeServiceService } from '../../../sedes/services/sede.service.service';
import { ProductoService } from '../../../productos/services/producto.service'; 
import { ProductConfigServiceService } from '../../services/product-config-service.service'; 
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-productos-config-register-model',
  standalone: true,
  imports: [CommonModule, FormsModule, FormModalShellComponent],
  templateUrl: './productos-config-register-model.component.html',
  styleUrl: './productos-config-register-model.component.css',
})
export class ProductosConfigRegisterModelComponent {
  private readonly sedeService = inject(SedeServiceService);
  private readonly productosService = inject(ProductoService);
  private readonly configService = inject(ProductConfigServiceService);
  private readonly toast = inject(ToastService);

  @Output() closeModal = new EventEmitter<void>();
  @Output() configCreada = new EventEmitter<void>();

  isSaving = false;

  sede: any = null;
  producto: any = null;

  busquedaSede = '';
  resultadosSede: any[] = [];
  isBuscandoSede = false;
  mostrarResultadosSede = false;

  busquedaProducto = '';
  resultadosProducto: any[] = [];
  isBuscandoProducto = false;
  mostrarResultadosProducto = false;

  form = {
    stockMinimoUnidades: 0,
    stockDeseadoUnidades: 0,
    diasAnticipacionVencimiento: 0,
  };

  buscarSedes(): void {
    const q = this.busquedaSede.trim().toLowerCase();
    this.isBuscandoSede = true;
    this.mostrarResultadosSede = true;

    this.sedeService.listSedes().subscribe({
      next: (data: any[]) => {
        this.resultadosSede = data.filter(
          (s) => s.activa !== false && (!q || s.nombre?.toLowerCase().includes(q))
        );
        this.isBuscandoSede = false;
      },
      error: () => {
        this.isBuscandoSede = false;
        this.toast.error('Error', 'No se pudo buscar la sede.');
      },
    });
  }

  seleccionarSede(sede: any): void {
    this.sede = sede;
    this.mostrarResultadosSede = false;
  }

  buscarProductos(): void {
    const q = this.busquedaProducto.trim().toLowerCase();
    this.isBuscandoProducto = true;
    this.mostrarResultadosProducto = true;

    this.productosService.listarProductos().subscribe({
      next: (data: any[]) => {
        this.resultadosProducto = data.filter((p) => {
          if (!q) return true;
          return `${p.nombreComercial ?? ''} ${p.principioActivo ?? ''} ${p.codigo ?? ''}`
            .toLowerCase()
            .includes(q);
        });
        this.isBuscandoProducto = false;
      },
      error: () => {
        this.isBuscandoProducto = false;
        this.toast.error('Error', 'No se pudo buscar los productos.');
      },
    });
  }

  seleccionarProducto(producto: any): void {
    this.producto = producto;
    this.mostrarResultadosProducto = false;
  }

  guardar(): void {
    if (!this.sede || !this.producto) {
      this.toast.warning('Datos incompletos', 'Selecciona una sede y un producto.');
      return;
    }

    const { stockMinimoUnidades, stockDeseadoUnidades, diasAnticipacionVencimiento } = this.form;
    if (stockMinimoUnidades < 0 || stockDeseadoUnidades < 0 || diasAnticipacionVencimiento < 0) {
      this.toast.warning('Valores inválidos', 'Los valores numéricos no pueden ser negativos.');
      return;
    }

    if (stockDeseadoUnidades < stockMinimoUnidades) {
      this.toast.warning('Stock inválido', 'El stock deseado no puede ser menor al stock mínimo.');
      return;
    }

    this.isSaving = true;
    this.configService
      .registrarConfiguracion({
        sedeId: this.sede.id,
        productoId: this.producto.id,
        stockMinimoUnidades: Number(stockMinimoUnidades),
        stockDeseadoUnidades: Number(stockDeseadoUnidades),
        diasAnticipacionVencimiento: Number(diasAnticipacionVencimiento),
      })
      .subscribe({
        next: () => {
          this.isSaving = false;
          this.toast.success(
            'Configuración registrada',
            `Se configuró ${this.producto.nombreComercial} en ${this.sede.nombre}.`
          );
          this.configCreada.emit();
        },
        error: (err) => {
          this.isSaving = false;
          this.toast.error(
            'Error al registrar',
            err?.error?.message || 'No se pudo guardar la configuración del producto.'
          );
        },
      });
  }
}
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ProductoService } from '../services/producto.service';
import { ProductoEditModalComponent } from '../components/producto-edit-modal/producto-edit-modal.component';
import { ProductoDetailModalComponent } from '../components/producto-detail-modal/producto-detail-modal.component';
import { ConfirmDialogService } from '../../../core/services/confirm-dialog.service';
import { ToastService } from '../../../core/services/toast.service';
import {
  PRODUCTO_SEARCHABLE_KEYS,
  PRODUCTO_TABLE_ACTIONS,
  PRODUCTO_TABLE_COLUMNS,
} from '../config/producto-table.config';

@Component({
  selector: 'app-productos-list',  
  standalone: true,
  imports: [CommonModule, DataTableComponent, ProductoEditModalComponent, ProductoDetailModalComponent], 
  templateUrl: './productos-list.component.html',
  styleUrl: './productos-list.component.css',
})
export class ProductosListComponent implements OnInit {
  readonly columns = PRODUCTO_TABLE_COLUMNS;
  readonly actions = PRODUCTO_TABLE_ACTIONS;
  readonly searchableKeys = PRODUCTO_SEARCHABLE_KEYS;
 
  private readonly productoService = inject(ProductoService);
  private readonly toast = inject(ToastService);
  private readonly confirmDialog = inject(ConfirmDialogService)

  filtroEstado: 'Todos' | 'Activo' | 'Inactivo' = 'Todos';

  productoSeleccionado: any | null = null;
  isEditModalOpen = false;

  productoADesactivar: any | null = null;
  isConfirmOpen = false;
  isProcessingStatus = false;

  productoDetalleId: string | null = null;
  isDetailModalOpen = false;

  listaProductos: any[] = [];

  ngOnInit(): void {
    this.mostrarProductos();
  }

  mostrarProductos(){
    this.productoService.listarProductos().subscribe({
      next: (data) => {
        this.listaProductos = data.map((u: any) => ({
          ...u,
          esPsicotropico: u.esPsicotropico === true ? 'Psicotropico' : 'Estandar',
          activo: u.activo === false ? 'Inactivo' : 'Activo'
        }));
      }
    })
  }

  get productosFiltrados(): any[] {
    if (this.filtroEstado === 'Todos') return this.listaProductos;
    return this.listaProductos.filter((p) => p.estadoTexto === this.filtroEstado);
  }

  get totalActivos(): number {
    return this.listaProductos.filter((p) => p.estadoTexto === 'Activo').length;
  }

  onTableAction(event: { actionId: string; row: any }): void {
    if (event.actionId === 'detail') {
      this.productoDetalleId = event.row.id;
      this.isDetailModalOpen = true;
      return;
    }

    if (event.actionId === 'edit') {
      this.productoSeleccionado = event.row;
      this.isEditModalOpen = true;
      return;
    } 

    if (event.actionId === 'toggle') {
      this.confirmarCambioEstado(event.row);
    }
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.productoSeleccionado = null;
  }

  closeDetailModal(): void {
    this.isDetailModalOpen = false;
    this.productoDetalleId = null;
  }

  onProductoActualizado(): void {
    this.closeEditModal();
    this.mostrarProductos(); 
  }

  closeConfirmDialog(): void {
    if (this.isProcessingStatus) return;
    this.isConfirmOpen = false;
    this.productoADesactivar = null;
  }

  async confirmarCambioEstado(producto: any): Promise<void> {
    const estaActivo = producto.activo === 'Activo';

    const confirmado = await this.confirmDialog.confirm({
      title: estaActivo ? 'Desactivar producto' : 'Activar producto',
      message: estaActivo
        ? `¿Estás seguro de desactivar "${producto.nombreComercial}"? Dejará de estar disponible para nuevos ingresos y ventas.`
        : `¿Deseas volver a activar "${producto.nombreComercial}" para habilitar su disponibilidad en catálogo?`,
      confirmLabel: estaActivo ? 'Sí, desactivar' : 'Sí, activar',
      tone: estaActivo ? 'danger' : 'primary',
      icon: estaActivo ? 'block' : 'check_circle',
    });

    if (!confirmado) return;

    this.productoService.desactivarProducto(producto.id).subscribe({
      next: () => {
        this.toast.success(
          estaActivo ? 'Producto desactivado' : 'Producto activado',
          `El producto "${producto.nombreComercial}" ahora figura como ${estaActivo ? 'Inactivo' : 'Activo'}.`
        );
        this.mostrarProductos();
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
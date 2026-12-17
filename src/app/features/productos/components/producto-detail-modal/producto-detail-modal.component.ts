import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormModalShellComponent } from '../../../../shared/components/form-modal-shell/form-modal-shell.component';
import { ProductoService } from '../../services/producto.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-producto-detail-modal',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, FormModalShellComponent],
  templateUrl: './producto-detail-modal.component.html',
  styleUrl: './producto-detail-modal.component.css',
})
export class ProductoDetailModalComponent implements OnInit {
  private readonly productosService = inject(ProductoService);
  private readonly toast = inject(ToastService);

  @Input({ required: true }) productoId!: string;
  @Output() closeModal = new EventEmitter<void>();

  producto: any | null = null;
  isLoading = true;

  ngOnInit(): void {
    this.cargarDetalle();
  }

  private cargarDetalle(): void {
    this.isLoading = true;
    this.productosService.obtenerProductoPorId(this.productoId).subscribe({
      next: (data) => {
        this.producto = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.toast.error(
          'Error al consultar producto',
          err?.error?.message || 'No se pudo obtener la ficha técnica del producto.'
        );
        this.closeModal.emit();
      },
    });
  }

  get estaActivo(): boolean {
    return this.producto?.activo === true;
  }

  get esPsicotropico(): boolean {
    return this.producto?.esPsicotropico === true;
  }

  get etiquetaIgv(): string {
    switch (String(this.producto?.tipoAfectacionIgvDefault ?? '10')) {
      case '10':
        return 'Gravado - Operación Onerosa (10)';
      case '20':
        return 'Exonerado - Operación Onerosa (20)';
      case '30':
        return 'Inafecto - Operación Onerosa (30)';
      default:
        return `Código ${this.producto?.tipoAfectacionIgvDefault}`;
    }
  }
}
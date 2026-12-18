import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormModalShellComponent } from '../../../../shared/components/form-modal-shell/form-modal-shell.component';
import { InventarioSedeService } from '../../services/inventario-sede.service';
import { ActualizarPreciosInventarioSedeRequest } from '../../models/inventario-sede.model';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-inventario-sede-precios-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, FormModalShellComponent],
  templateUrl: './inventario-sede-precios-modal.component.html',
  styleUrl: './inventario-sede-precios-modal.component.css',
})
export class InventarioSedePreciosModalComponent implements OnInit {
  private readonly inventarioSedeService = inject(InventarioSedeService);
  private readonly toast = inject(ToastService);

  @Input({ required: true }) registro!: any;
  @Output() closeModal = new EventEmitter<void>();
  @Output() preciosActualizados = new EventEmitter<void>();

  isSaving = false;

  form = {
    precioVentaUnidad: '' as number | string,
    precioVentaBlister: '' as number | string,
    precioVentaCaja: '' as number | string,
  };

  ngOnInit(): void {
    this.form = {
      precioVentaUnidad: this.registro?.precioVentaUnidad ?? '',
      precioVentaBlister: this.registro?.precioVentaBlister ?? '',
      precioVentaCaja: this.registro?.precioVentaCaja ?? '',
    };
  }

  guardar(): void {
    const campos = [
      { key: 'precioVentaUnidad', label: 'unidad' },
      { key: 'precioVentaBlister', label: 'blíster' },
      { key: 'precioVentaCaja', label: 'caja' },
    ] as const;

    const payload: ActualizarPreciosInventarioSedeRequest = {};

    for (const { key, label } of campos) {
      const valor = this.form[key];

      if (valor === '' || valor === null || valor === undefined) continue;

      const precio = Number(valor);

      if (!Number.isFinite(precio) || precio < 0) {
        this.toast.warning('Valor inválido', `El precio por ${label} no es válido.`);
        return;
      }

      if (precio !== Number(this.registro[key])) {
        payload[key] = precio;
      }
    }

    if (Object.keys(payload).length === 0) {
      this.toast.warning('Sin cambios', 'Modifica al menos un precio para actualizar.');
      return;
    }

    this.isSaving = true;

    this.inventarioSedeService.actualizarPrecios(this.registro.id, payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.success(
          'Precios actualizados',
          `Se actualizaron los precios del lote ${this.registro.codigoLote}.`
        );
        this.preciosActualizados.emit();
      },
      error: (err) => {
        this.isSaving = false;
        this.toast.error('Error al actualizar', err?.error?.message || 'No se pudieron actualizar los precios.');
      },
    });
  }
}
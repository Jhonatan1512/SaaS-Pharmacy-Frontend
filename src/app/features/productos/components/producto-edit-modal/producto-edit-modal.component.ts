import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { DynamicFormModalComponent } from '../../../../shared/components/dynamic-form-modal/dynamic-form-modal.component';
import { FormSectionConfig } from '../../../../shared/components/dynamic-form-modal/dynamic-form.model';
import { PRODUCTO_EDIT_FORM_SECTIONS } from '../../config/producto-edit-form.config';
import { ActualizarProductoRequest } from '../../models/producto-model';
import { ProductoService } from '../../services/producto.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-producto-edit-modal',
  standalone: true,
  imports: [DynamicFormModalComponent],
  templateUrl: './producto-edit-modal.component.html',
  styleUrl: './producto-edit-modal.component.css', 
})
export class ProductoEditModalComponent implements OnChanges {
  private readonly productosService = inject(ProductoService);
  private readonly toast = inject(ToastService); 

  @Input({ required: true }) producto!: any;
  @Output() closeModal = new EventEmitter<void>();
  @Output() productoActualizado = new EventEmitter<void>();

  isSaving = false;
  formSections: FormSectionConfig[] = structuredClone(PRODUCTO_EDIT_FORM_SECTIONS);

  private readonly camposNumericos: (keyof ActualizarProductoRequest)[] = [
    'unidadesPorCaja',
    'unidadesPorBlister',
    'precioCaja',
    'precioBlister',
    'precioUnidad',
  ];

  private readonly camposTexto: (keyof ActualizarProductoRequest)[] = [
    'codigoBarras',
    'codigoProductoSunat',
    'nombreComercial',
    'principioActivo',
    'presentacion',
    'registroSanitario',
    'tipoAfectacionIgvDefault',
  ];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['producto'] && this.producto) {
      this.precargarFormulario();
    }
  }

  private precargarFormulario(): void {
    this.formSections = structuredClone(PRODUCTO_EDIT_FORM_SECTIONS);

    for (const section of this.formSections) {
      for (const field of section.fields) {
        const valorOriginal = this.producto[field.name];
        if (valorOriginal !== undefined && valorOriginal !== null) {
          field.defaultValue = valorOriginal;
        }
      }
    }
  }

  guardarCambios(formValues: Record<string, any>): void {
    const payload = this.construirPayloadParcial(formValues);

    if (Object.keys(payload).length === 0) {
      this.toast.warning('Sin cambios', 'No se modificó ningún dato del producto.');
      return;
    }

    this.isSaving = true;
    this.productosService.actualizarProducto(this.producto.id, payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.success(
          'Producto actualizado',
          `Se guardaron los cambios de ${payload.nombreComercial || this.producto.nombreComercial}.`
        );
        this.productoActualizado.emit();
      },
      error: (err) => {
        this.isSaving = false;
        const msg = err?.error?.message || 'No se pudo actualizar el producto.';
        this.toast.error('Error al actualizar', msg);
      },
    });
  }

  private construirPayloadParcial(formValues: Record<string, any>): ActualizarProductoRequest {
    const payload: Record<string, any> = {};

    for (const key of this.camposTexto) {
      const nuevo = String(formValues[key] ?? '').trim();
      const anterior = String(this.producto[key] ?? '').trim();
      if (nuevo !== '' && nuevo !== anterior) {
        payload[key] = nuevo;
      }
    }

    for (const key of this.camposNumericos) {
      const rawNuevo = formValues[key];
      if (rawNuevo === '' || rawNuevo === null || rawNuevo === undefined) continue;

      const nuevo = Number(rawNuevo);
      const anterior = Number(this.producto[key] ?? 0);
      if (!Number.isNaN(nuevo) && nuevo !== anterior) {
        payload[key] = nuevo;
      }
    }

    const nuevoPsico = Boolean(formValues['esPsicotropico']);
    const anteriorPsico = Boolean(this.producto['esPsicotropico']);
    if (nuevoPsico !== anteriorPsico) {
      payload['esPsicotropico'] = nuevoPsico;
    }

    return payload as ActualizarProductoRequest;
  }
}
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  inject,
} from '@angular/core';
import { DynamicFormModalComponent } from '../../../../shared/components/dynamic-form-modal/dynamic-form-modal.component';
import { FormSectionConfig } from '../../../../shared/components/dynamic-form-modal/dynamic-form.model';
import { LOTE_EDIT_FORM_SECTIONS } from '../../config/lote-edit-form.config';
import { LoteModelRequest } from '../../models/lote-model';
import { LotesService } from '../../services/lotes.service';
import { ProductoService } from '../../../productos/services/producto.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-lote-edit-modal',
  standalone: true,
  imports: [DynamicFormModalComponent], 
  templateUrl: './lote-edit-modal.component.html',
  styleUrl: './lote-edit-modal.component.css',
})
export class LoteEditModalComponent implements OnInit, OnChanges {
  private readonly lotesService = inject(LotesService);
  private readonly productosService = inject(ProductoService);
  private readonly toast = inject(ToastService);

  @Input({ required: true }) lote!: any; 
  @Output() closeModal = new EventEmitter<void>();
  @Output() loteActualizado = new EventEmitter<void>();

  isSaving = false;
  formSections: FormSectionConfig[] = structuredClone(LOTE_EDIT_FORM_SECTIONS);
  private productosOptions: { label: string; value: string }[] = [];

  ngOnInit(): void {
    this.cargarProductos();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['lote'] && this.lote) {
      this.precargarFormulario();
    }
  }

  private cargarProductos(): void {
    this.productosService.listarProductos().subscribe({
      next: (productos: any[]) => {
        this.productosOptions = productos.map((p) => ({
          label: `${p.nombreComercial} (${p.presentacion || 'Estándar'})`,
          value: p.id,
        }));
        this.precargarFormulario();
      },
    });
  }

  private precargarFormulario(): void {
    if (!this.lote) return;

    this.formSections = structuredClone(LOTE_EDIT_FORM_SECTIONS);

    for (const section of this.formSections) {
      for (const field of section.fields) {
        if (field.name === 'productoId') {
          field.options = this.productosOptions;
          field.defaultValue = this.lote.productoId ?? '';
        } else if (field.name === 'fechaVencimiento') {
          field.defaultValue = this.extraerFechaInput(this.lote.fechaVencimiento);
        } else if (this.lote[field.name] !== undefined && this.lote[field.name] !== null) {
          field.defaultValue = this.lote[field.name];
        }
      }
    }
  }

  guardarCambios(formValues: Record<string, any>): void {
    const payload = this.construirPayloadParcial(formValues);

    if (Object.keys(payload).length === 0) {
      this.toast.warning('Sin cambios', 'No se modificó ningún dato del lote.');
      return;
    }

    this.isSaving = true;
    this.lotesService.actualizarLote(this.lote.id, payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.success(
          'Lote actualizado',
          `Se guardaron los cambios del lote ${payload.codigoLote || this.lote.codigoLote}.`
        );
        this.loteActualizado.emit();
      },
      error: (err) => {
        this.isSaving = false;
        const msg = err?.error?.message || 'No se pudo actualizar el lote.';
        this.toast.error('Error al actualizar', msg);
        console.log(err);
      },
    });
  }

  private construirPayloadParcial(formValues: Record<string, any>): LoteModelRequest {
    const payload: LoteModelRequest = {};

    const nuevoProductoId = String(formValues['productoId'] ?? '').trim();
    const anteriorProductoId = String(this.lote.productoId ?? '').trim();
    if (nuevoProductoId && nuevoProductoId !== anteriorProductoId) {
      payload.productoId = nuevoProductoId;
    }

    const nuevoCodigo = String(formValues['codigoLote'] ?? '').trim();
    const anteriorCodigo = String(this.lote.codigoLote ?? '').trim();
    if (nuevoCodigo && nuevoCodigo !== anteriorCodigo) {
      payload.codigoLote = nuevoCodigo;
    }

    const nuevaFecha = String(formValues['fechaVencimiento'] ?? '').trim();
    const anteriorFecha = this.extraerFechaInput(this.lote.fechaVencimiento);
    if (nuevaFecha && nuevaFecha !== anteriorFecha) {
      payload.fechaVencimiento = new Date(`${nuevaFecha}T00:00:00Z`).toISOString();
    }

    const rawCosto = formValues['precioCostoUnitario'];
    if (rawCosto !== '' && rawCosto !== null && rawCosto !== undefined) {
      const nuevoCosto = Number(rawCosto);
      const anteriorCosto = Number(this.lote.precioCostoUnitario ?? 0);
      if (!Number.isNaN(nuevoCosto) && nuevoCosto !== anteriorCosto) {
        payload.precioCostoUnitario = nuevoCosto;
      }
    }

    const nuevaCantidad = formValues['cantidadInicialUnidades'];
    if (nuevaCantidad !== '' && nuevaCantidad !== null && nuevaCantidad !== undefined) {
      const nuevoCatidadIngresada = Number(nuevaCantidad);
      const cantidadAnterior = Number(this.lote.cantidadInicialUnidades ?? 0);
      if (!Number.isNaN(nuevoCatidadIngresada) && nuevoCatidadIngresada !== cantidadAnterior) {
        payload.cantidadInicialUnidades = nuevoCatidadIngresada;
      }
    }

    return payload; 
  }

  private extraerFechaInput(fechaIso?: string): string {
    if (!fechaIso) return '';
    return String(fechaIso).split('T')[0];
  }
}
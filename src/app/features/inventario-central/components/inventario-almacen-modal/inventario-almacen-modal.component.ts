import { Component, EventEmitter, Output, Input, inject } from '@angular/core';
import { DynamicFormModalComponent } from '../../../../shared/components/dynamic-form-modal/dynamic-form-modal.component';
import { INVENTARIO_ALMACEN_FORM_SECTIONS } from '../../config/inventario-almacen-form.config';
import { RegistroIngresoAlmacenRequest } from '../../models/inventario-almacen.model';
import { InventarioCentralService } from '../../services/inventario-central.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-inventario-almacen-modal',
  standalone: true,
  imports: [DynamicFormModalComponent],
  template: `
    <app-dynamic-form-modal
      kicker="ABASTECIMIENTO Y TRAZABILIDAD"
      title="Registrar Ingreso: Producto, Lote y Stock Inicial"
      icon="inventory_2"
      submitLabel="Registrar ingreso completo"
      maxWidth="880px"
      [wizardMode]="true"
      [sections]="formSections"
      [isSaving]="isSaving"
      (closeModal)="closeModal.emit()"
      (formSubmit)="guardarIngreso($event)"
    />
  `,
})
export class InventarioAlmacenModalComponent {
  private readonly inventarioService = inject(InventarioCentralService);
  private readonly toast = inject(ToastService);

  @Output() closeModal = new EventEmitter<void>();
  @Output() ingresoRegistrado = new EventEmitter<void>();

  readonly formSections = INVENTARIO_ALMACEN_FORM_SECTIONS;
  isSaving = false;

  guardarIngreso(datos: Record<string, any>): void {
    const usaBlister = Boolean(datos['tieneBlister']);
    const fechaIso = datos['fechaVencimiento']
      ? new Date(`${datos['fechaVencimiento']}T00:00:00Z`).toISOString()
      : new Date().toISOString();

    const payload: RegistroIngresoAlmacenRequest = {
      codigoBarras: datos['codigoBarras'] || '',
      codigoProductoSunat: datos['codigoProductoSunat'] || '',
      nombreComercial: datos['nombreComercial'],
      principioActivo: datos['principioActivo'],
      presentacion: datos['presentacion'],
      registroSanitario: datos['registroSanitario'],
      esPsicotropico: Boolean(datos['esPsicotropico']),
      tipoAfectacionIgvDefault: datos['tipoAfectacionIgvDefault'] || '10',
      unidadesPorCaja: Number(datos['unidadesPorCaja'] ?? 1),
      unidadesPorBlister: usaBlister ? Number(datos['unidadesPorBlister'] ?? 0) : 0,
      precioCaja: Number(datos['precioCaja'] ?? 0),
      precioBlister: usaBlister ? Number(datos['precioBlister'] ?? 0) : 0,
      precioUnidad: Number(datos['precioUnidad'] ?? 0),
      codigoLote: datos['codigoLote'],
      fechaVencimiento: fechaIso,
      precioCostoUnitario: Number(datos['precioCostoUnitario'] ?? 0),
      cantidadUnidades: Number(datos['cantidadUnidades'] ?? 0),
      stockMinimoAlmacenCentral: Number(datos['stockMinimoAlmacenCentral'] ?? 0),
      referenciaDocumento: datos['referenciaDocumento']?.trim() || null,
    };

    this.isSaving = true;

    this.inventarioService.registrarIngreso(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.success(
          'Ingreso registrado correctamente',
          `Se registró "${payload.nombreComercial}" (Lote ${payload.codigoLote}) y su movimiento en Kardex.`
        );
        this.ingresoRegistrado.emit();
        this.closeModal.emit();
      },
      error: (err) => {
        this.isSaving = false;
        this.toast.error(
          'Error al registrar ingreso',
          err.error?.message || 'No se pudo completar el registro en Almacén Central.'
        );
      },
    });
  }

}

import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { DynamicFormModalComponent } from '../../../../shared/components/dynamic-form-modal/dynamic-form-modal.component';
import { FormSectionConfig } from '../../../../shared/components/dynamic-form-modal/dynamic-form.model';
import { LookupItem } from '../../../../shared/components/entity-lookup-field/entity-lookup.model';
import { INGRESO_LOTE_EXISTENTE_FORM_SECTIONS } from '../../config/ingreso-lote-existente-form.config'; 
import { RegistroLoteExistenteRequest } from '../../models/inventario-almacen.model'; 
import { InventarioCentralService } from '../../services/inventario-central.service';
import { ProductoService } from '../../../productos/services/producto.service'; 
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-ingreso-lote-modal',
  standalone: true,
  imports: [DynamicFormModalComponent],
  template: `
    <app-dynamic-form-modal
      kicker="REABASTECIMIENTO DE CATÁLOGO"
      title="Registrar Nuevo Lote de Producto Existente"
      icon="add_business"
      submitLabel="Registrar lote en almacén"
      maxWidth="740px"
      [sections]="formSections"
      [isSaving]="isSaving"
      (closeModal)="closeModal.emit()"
      (lookupConsult)="buscarProductos($event)"
      (formSubmit)="guardarLote($event)"
    />
  `,
})
export class IngresoLoteModalComponent implements OnInit {
  private readonly inventarioService = inject(InventarioCentralService);
  private readonly productosService = inject(ProductoService);
  private readonly toast = inject(ToastService);

  @Output() closeModal = new EventEmitter<void>();
  @Output() loteRegistrado = new EventEmitter<void>();

  isSaving = false;
  formSections: FormSectionConfig[] = structuredClone(INGRESO_LOTE_EXISTENTE_FORM_SECTIONS);
  private catalogoProductos: LookupItem[] = [];

  ngOnInit(): void {
    this.cargarProductosCatalogo('');
  }

  buscarProductos(event: { fieldName: string; query: string }): void {
    if (event.fieldName !== 'productoId') return;
    this.cargarProductosCatalogo(event.query);
  }

  private cargarProductosCatalogo(query: string): void {
    const campoProducto = this.formSections[0]?.fields.find((f) => f.name === 'productoId');
    if (!campoProducto) return;

    campoProducto.isLoadingLookup = true;

    this.productosService.listarProductos().subscribe({
      next: (productos: any[]) => {
        this.catalogoProductos = productos.map((p) => ({
          id: p.id,
          code: p.codigoBarras || p.codigoProductoSunat || 'S/C',
          title: p.nombreComercial,
          subtitle: `${p.principioActivo || ''} · ${p.presentacion || ''}`.replace(/^ · | · $/g, ''),
        }));

        const q = query.trim().toLowerCase();
        campoProducto.lookupItems = q
          ? this.catalogoProductos.filter(
              (item: any) =>
                item.code.toLowerCase().includes(q) ||
                item.title.toLowerCase().includes(q) ||
                (item.subtitle ?? '').toLowerCase().includes(q)
            )
          : this.catalogoProductos;

        campoProducto.isLoadingLookup = false;
      },
      error: () => {
        campoProducto.isLoadingLookup = false;
        this.toast.error('Error de consulta', 'No se pudo cargar el catálogo de productos.');
      },
    });
  }

  guardarLote(datos: Record<string, any>): void {
    const fechaRaw = String(datos['fechaVencimiento'] ?? '').trim();
    const fechaIso = fechaRaw.includes('T') ? fechaRaw : `${fechaRaw}T00:00:00.000Z`;

    const payload: RegistroLoteExistenteRequest = {
      productoId: datos['productoId'],
      codigoLote: String(datos['codigoLote'] ?? '').trim().toUpperCase(),
      fechaVencimiento: fechaIso,
      precioCostoUnitario: Number(datos['precioCostoUnitario'] ?? 0),
      cantidadUnidades: Number(datos['cantidadUnidades'] ?? 0),
      stockMinimoAlmacenCentral: Number(datos['stockMinimoAlmacenCentral'] ?? 100),
      referenciaDocumento: datos['referenciaDocumento']?.trim() || null,
    };

    this.isSaving = true;
    this.inventarioService.registrarLoteExistente(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.toast.success(
          'Lote registrado',
          `El lote ${payload.codigoLote} ingresó correctamente a Almacén Central.`
        );
        this.loteRegistrado.emit();
      },
      error: (err) => {
        this.isSaving = false;
        const msg = err?.error?.message || 'No se pudo registrar el lote en almacén.';
        this.toast.error('Error al registrar lote', msg);
      },
    });
  }
}

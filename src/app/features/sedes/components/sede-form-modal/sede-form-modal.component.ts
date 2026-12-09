import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { DynamicFormModalComponent } from '../../../../shared/components/dynamic-form-modal/dynamic-form-modal.component';
import { SedeRequest } from '../../models/sede.model';
import { SedeServiceService } from '../../services/sede.service.service';
import { ToastService } from '../../../../core/services/toast.service';
import { SEDE_FORM_SECTIONS } from '../../config/sede-form.config';

@Component({ 
  selector: 'app-sede-form-modal',
  standalone: true,
  imports: [DynamicFormModalComponent],
  template: `
    <app-dynamic-form-modal
      kicker="DIRECTORIO DE RED FARMACÉUTICA"
      [title]="sedeEditar ? 'Editar Sucursal' : 'Registrar Nueva Sede'"
      [icon]="sedeEditar ? 'edit_location_alt' : 'add_business'"
      [submitLabel]="sedeEditar ? 'Guardar cambios' : 'Registrar sede'"
      [sections]="formSections"
      [initialData]="sedeEditar"
      [isSaving]="isSaving"
      (closeModal)="closeModal.emit()"
      (formSubmit)="guardarSede($event)"/>`,
})
export class SedeFormModalComponent {
  private sedesService = inject(SedeServiceService);
  private toast = inject(ToastService);
 
  @Input() sedeEditar: any = null;
  @Output() closeModal = new EventEmitter<void>();
  @Output() sedeCreada = new EventEmitter<void>();

  isSaving = false;
  readonly formSections = SEDE_FORM_SECTIONS;  

  guardarSede(datos: Record<string, any>): void {
    const payload = datos as SedeRequest;
    this.isSaving = true;

    if (this.sedeEditar) {
      this.sedesService.updateSede(this.sedeEditar.id, payload).subscribe({
        next: () => {
          this.isSaving = false;
          this.toast.success(
            'Sucursal actualizada',
            `Los datos de "${payload.nombre}" se guardaron correctamente.`
          );
          this.sedeCreada.emit();
          this.closeModal.emit();
        },
        error: (err) => {
          this.isSaving = false;
          this.toast.error(
            'Error al actualizar',
            err.error?.message || 'No se pudieron guardar los cambios de la sede.'
          );
        },
      });
    } else {
      this.sedesService.create(payload).subscribe({
        next: () => {
          this.isSaving = false;
          this.toast.success(
            'Sede registrada',
            `La sucursal "${payload.nombre}" ya está disponible en la red.`
          );
          this.sedeCreada.emit();
          this.closeModal.emit();
        },
        error: (err) => {
          this.isSaving = false;
          this.toast.error(
            'No se pudo registrar',
            err.error?.message || 'Ocurrió un problema al registrar la nueva sede.'
          );
        },
      });
    }
  }
}
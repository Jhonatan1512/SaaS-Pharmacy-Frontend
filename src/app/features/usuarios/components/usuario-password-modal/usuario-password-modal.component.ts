import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { DynamicFormModalComponent } from '../../../../shared/components/dynamic-form-modal/dynamic-form-modal.component';
import { USER_PASSWORD_FORM_SECTIONS } from './usuario-password.config'; 
import { UsuarioService } from '../../services/usuario.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-usuario-password-modal',
  standalone: true,
  imports: [DynamicFormModalComponent],
  template: `
    <app-dynamic-form-modal
      kicker="SEGURIDAD DE CUENTA"
      [title]="'Cambiar Contraseña — ' + (usuario?.nombreCompletoRazonSocial || 'Usuario')"
      icon="key"
      submitLabel="Actualizar contraseña"
      maxWidth="520px"
      [sections]="formSections"
      [isSaving]="isSaving"
      (closeModal)="closeModal.emit()"
      (formSubmit)="onConfirmarCambio($event)"/>`,
}) 
export class UsuarioPasswordModalComponent {
  private readonly userService = inject(UsuarioService);
  private readonly toast = inject(ToastService); 

  @Input({ required: true }) usuario: any;
  @Output() closeModal = new EventEmitter<void>();

  readonly formSections = USER_PASSWORD_FORM_SECTIONS;
  isSaving = false;

  onConfirmarCambio(datos: any): void {
    this.isSaving = true;

    this.userService.changePassword(this.usuario.id, datos).subscribe({
      next: () => {
        this.isSaving = false; 
        this.toast.success( 
          'Contraseña actualizada',
          'La credencial se actualizadas correctamente.'
        );
        this.closeModal.emit();
      },
      error: (err) => {
        this.isSaving = false;
        this.toast.error(
          'Error al cambiar contraseña',
          err.error?.message || 'No se pudo actualizar la contraseña del usuario.'
        );
        console.log(err);
      }
    });
  }
}
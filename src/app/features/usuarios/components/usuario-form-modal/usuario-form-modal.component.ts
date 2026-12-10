import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { DynamicFormModalComponent } from '../../../../shared/components/dynamic-form-modal/dynamic-form-modal.component';
import { FormFieldConfig, FormSectionConfig } from '../../../../shared/components/dynamic-form-modal/dynamic-form.model';
import { createUserFormSections } from '../../config/usuario-form.config';
import { UsuarioRequest } from '../../models/usuario.model';
import { UsuarioService } from '../../services/usuario.service';
import { SedeServiceService } from '../../../sedes/services/sede.service.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-usuario-form-modal',
  standalone: true,
  imports: [DynamicFormModalComponent],
  template: `
    <app-dynamic-form-modal
      kicker="ADMINISTRACIÓN DE PERSONAL"
      [title]="usuarioEditar ? 'Editar Usuario' : 'Registrar Nuevo Usuario'"
      [icon]="usuarioEditar ? 'manage_accounts' : 'person_add'"
      [submitLabel]="usuarioEditar ? 'Guardar cambios' : 'Registrar usuario'"
      [sections]="formSections"
      [initialData]="usuarioEditar"
      [isSaving]="isSaving"
      (closeModal)="closeModal.emit()"
      (lookupConsult)="onLookupConsult($event)"
      (formSubmit)="guardarUsuario($event)"/>`,
})
export class UsuarioFormModalComponent implements OnInit {
  private usuariosService = inject(UsuarioService);
  private sedesService = inject(SedeServiceService);
  private toast = inject(ToastService);

  @Input() usuarioEditar: any = null;
  @Output() closeModal = new EventEmitter<void>();
  @Output() usuarioGuardado = new EventEmitter<void>();

  formSections: FormSectionConfig[] = createUserFormSections();
  isSaving = false;

  ngOnInit(): void {
    if (this.usuarioEditar?.sedeId) {
      const sedeField = this.getSedeField();
      if (sedeField) {
        sedeField.selectedLookupItem = {
          id: this.usuarioEditar.sedeId,
          title: this.usuarioEditar.sedeNombre || 'Sede asignada',
        };
      }
    }
  }

  private getSedeField(): FormFieldConfig | undefined {
    return this.formSections
      .flatMap((s) => s.fields)
      .find((f) => f.name === 'sedeId');
  }

  onLookupConsult(event: { fieldName: string; query: string }): void {
    if (event.fieldName !== 'sedeId') return;

    const sedeField = this.getSedeField();
    if (!sedeField) return;

    sedeField.isLoadingLookup = true;

    this.sedesService.sedesActivas().subscribe({
      next: (sedes) => {
        sedeField.isLoadingLookup = false;
        sedeField.lookupItems = sedes
          .filter((s) => s.activo !== false)
          .map((s) => ({
            id: s.id,
            code: s.ubigeo,
            title: s.nombre,
            subtitle: `${s.distrito} — ${s.direccion}`,
          }));
      },
      error: () => {
        sedeField.isLoadingLookup = false;
        this.toast.error('Error al consultar', 'No se pudieron obtener las sedes.');
      },
    });
  }

  guardarUsuario(datos: Record<string, any>): void {
    const payload = datos as UsuarioRequest;

    this.isSaving = true;

    if(this.usuarioEditar){
      this.usuariosService.updateUser(this.usuarioEditar.id, payload).subscribe({
        next: () => {
          this.isSaving = false;
          this.toast.success(
            'Datos Actualizados',
            'Los datos del usuarios han sido actualizados'
          )
          this.usuarioGuardado.emit()
          this.closeModal.emit();
        }
      });
    } else {
      this.usuariosService.createUser(payload).subscribe({
        next: () => {
          this.isSaving = false;
          this.toast.success(
            'Registro creado',
            'Usuario registrado correctamente'
          ),
          this.usuarioGuardado.emit(),
          this.closeModal.emit()
        },
        error: (err) => {
          this.isSaving = false;
            this.toast.error(
              'No se pudo registrar',
              err.error?.message || 'Ocurrió un problema al registrar el usuario.'
            );
        }
      });
    }
  }
}
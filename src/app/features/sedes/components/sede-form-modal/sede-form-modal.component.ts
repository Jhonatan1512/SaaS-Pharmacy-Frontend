import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SedeRequest } from '../../models/sede.model';
import { SedeServiceService } from '../../services/sede.service.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-sede-form-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './sede-form-modal.component.html',
  styleUrl: './sede-form-modal.component.css',
})
export class SedeFormModalComponent implements OnInit {
  private sedesService = inject(SedeServiceService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);

  @Input() sedeEditar: any = null;

  @Output() closeModal = new EventEmitter<void>();
  @Output() sedeCreada = new EventEmitter<void>();

  isSaving = false;

  sedeForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    telefono: ['', Validators.pattern(/^\d{9}$/)],
    ubigeo: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    departamento: ['', Validators.required],
    provincia: ['', Validators.required],
    distrito: ['', Validators.required],
    direccion: ['', Validators.required],
  });

  ngOnInit(): void {
    if (this.sedeEditar) {
      this.sedeForm.patchValue({
        nombre: this.sedeEditar.nombre,
        telefono: this.sedeEditar.telefono,
        ubigeo: this.sedeEditar.ubigeo,
        departamento: this.sedeEditar.departamento,
        provincia: this.sedeEditar.provincia,
        distrito: this.sedeEditar.distrito,
        direccion: this.sedeEditar.direccion,
      });
    }
  }

  cerrar(): void {
    this.closeModal.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget && !this.isSaving) {
      this.cerrar();
    }
  }

  campoInvalido(campo: string): boolean {
    const control = this.sedeForm.get(campo);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  guardarSede(): void {
    if (this.sedeForm.invalid) {
      this.sedeForm.markAllAsTouched();
      return;
    }

    const { nombre, direccion, departamento, provincia, distrito, ubigeo, telefono } =
      this.sedeForm.value;

    const datosLimpios: SedeRequest = {
      nombre: (nombre ?? '').trim(),
      direccion: (direccion ?? '').trim(),
      departamento: (departamento ?? '').trim(),
      provincia: (provincia ?? '').trim(),
      distrito: (distrito ?? '').trim(),
      ubigeo: (ubigeo ?? '').trim(),
      telefono: (telefono ?? '').trim(),
    };

    if (this.sedeEditar) {
      const cambios: Partial<SedeRequest> = {};

      (Object.keys(datosLimpios) as (keyof SedeRequest)[]).forEach((key) => {
        const valorOriginal = String(this.sedeEditar[key] ?? '').trim();
        if (datosLimpios[key] !== valorOriginal) {
          cambios[key] = datosLimpios[key];
        }
      });

      if (Object.keys(cambios).length === 0) {
        this.toast.info(
          'Sin cambios detectados',
          'No has modificado ningún dato de la sucursal.'
        );
        return;
      }

      this.isSaving = true;
      this.sedesService.updateSede(this.sedeEditar.id, cambios).subscribe({
        next: () => {
          this.isSaving = false;
          this.toast.success(
            'Sucursal actualizada',
            `Los datos de "${datosLimpios.nombre}" se guardaron correctamente.`
          );
          this.sedeCreada.emit();
          this.cerrar();
          this.limpiarCampos();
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
      this.isSaving = true;
      this.sedesService.create(datosLimpios).subscribe({
        next: () => {
          this.isSaving = false;
          this.toast.success(
            'Sede registrada',
            `La sucursal "${datosLimpios.nombre}" ya está disponible en la red.`
          );
          this.sedeCreada.emit();
          this.cerrar();
          this.limpiarCampos();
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

  limpiarCampos(): void {
    this.sedeForm.reset({
      nombre: '',
      telefono: '',
      ubigeo: '',
      departamento: '',
      provincia: '',
      distrito: '',
      direccion: '',
    });
  }
}
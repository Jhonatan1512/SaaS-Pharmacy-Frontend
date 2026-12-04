import { Component, OnInit, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SedeItem, SedeRequest } from '../../models/sede.model';

@Component({
  selector: 'app-sede-form-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './sede-form-modal.component.html',
  styleUrl: './sede-form-modal.component.css',
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class SedeFormModalComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly sedeToEdit = input<SedeItem | null>(null);
  readonly isSaving = input<boolean>(false);

  readonly closeModal = output<void>();
  readonly saveSede = output<SedeRequest>();

  readonly sedeForm = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    telefono: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
    ubigeo: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    departamento: ['La Libertad', [Validators.required, Validators.minLength(3)]],
    provincia: ['Trujillo', [Validators.required, Validators.minLength(3)]],
    distrito: ['', [Validators.required, Validators.minLength(3)]],
    direccion: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(180)]],
  });

  constructor() {
    effect(() => {
      const current = this.sedeToEdit();
      if (current) {
        this.sedeForm.patchValue({
          nombre: current.nombre,
          telefono: current.telefono,
          ubigeo: current.ubigeo,
          departamento: current.departamento,
          provincia: current.provincia,
          distrito: current.distrito,
          direccion: current.direccion,
        });
      } else {
        this.sedeForm.reset({
          nombre: '',
          telefono: '',
          ubigeo: '',
          departamento: 'La Libertad',
          provincia: 'Trujillo',
          distrito: '',
          direccion: '',
        });
      }
    });
  }

  ngOnInit(): void {}

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget && !this.isSaving()) {
      this.closeModal.emit();
    }
  }

  onEscapeKey(): void {
    if (!this.isSaving()) {
      this.closeModal.emit();
    }
  }

  hasError(controlName: keyof typeof this.sedeForm.controls): boolean {
    const control = this.sedeForm.controls[controlName];
    return control.invalid && (control.touched || control.dirty);
  }

  getErrorMessage(controlName: keyof typeof this.sedeForm.controls): string {
    const control = this.sedeForm.controls[controlName];
    if (!control.errors) return '';

    if (control.errors['required']) {
      return 'Este campo es obligatorio.';
    }
    if (control.errors['pattern'] && controlName === 'ubigeo') {
      return 'El código Ubigeo debe contener exactamente 6 dígitos numéricos.';
    }
    if (control.errors['minlength']) {
      const reqLength = control.errors['minlength'].requiredLength;
      return `Ingresa al menos ${reqLength} caracteres.`;
    }
    return 'Verifica el formato ingresado.';
  }

  onSubmit(): void {
    if (this.sedeForm.invalid) {
      this.sedeForm.markAllAsTouched();
      return;
    }

    const raw = this.sedeForm.getRawValue();
    const payload: SedeRequest = {
      nombre: raw.nombre.trim(),
      direccion: raw.direccion.trim(),
      departamento: raw.departamento.trim(),
      provincia: raw.provincia.trim(),
      distrito: raw.distrito.trim(),
      ubigeo: raw.ubigeo.trim(),
      telefono: raw.telefono.trim(),
    };

    this.saveSede.emit(payload);
  }
}
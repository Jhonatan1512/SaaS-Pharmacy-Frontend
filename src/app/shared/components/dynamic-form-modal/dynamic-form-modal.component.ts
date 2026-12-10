import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { FormModalShellComponent } from '../form-modal-shell/form-modal-shell.component';
import { EntityLookupFieldComponent } from '../entity-lookup-field/entity-lookup-field.component';
import { LookupItem } from '../entity-lookup-field/entity-lookup.model';
import { FormFieldConfig, FormSectionConfig } from './dynamic-form.model';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-dynamic-form-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormModalShellComponent,
    EntityLookupFieldComponent,
  ],
  templateUrl: './dynamic-form-modal.component.html',
  styleUrl: './dynamic-form-modal.component.css',
})
export class DynamicFormModalComponent implements OnInit, OnChanges {
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);

  @Input() kicker: string = 'GESTIÓN DEL SISTEMA';
  @Input() title: string = '';
  @Input() icon: string = 'edit_square';
  @Input() submitLabel: string = 'Guardar';
  @Input() maxWidth: string = '720px';
  @Input() wizardMode: boolean = false;

  @Input({ required: true }) sections: FormSectionConfig[] = [];
  @Input() initialData: Record<string, any> | null = null;
  @Input() isSaving: boolean = false;

  @Output() closeModal = new EventEmitter<void>();
  @Output() formSubmit = new EventEmitter<Record<string, any>>();
  @Output() lookupConsult = new EventEmitter<{ fieldName: string; query: string }>();

  form!: FormGroup;
  currentStepIndex = 0;
  passwordVisibility: Record<string, boolean> = {};

  get visibleSections(): FormSectionConfig[] {
    if (!this.wizardMode) return this.sections;
    return this.sections[this.currentStepIndex] ? [this.sections[this.currentStepIndex]] : [];
  }

  get isFirstStep(): boolean {
    return this.currentStepIndex === 0;
  }

  get isLastStep(): boolean {
    return this.currentStepIndex >= this.sections.length - 1;
  }

  ngOnInit(): void {
    this.buildForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['sections'] && !changes['sections'].firstChange && this.form) {
      // Mantiene intacto el estado de los controles mientras se actualizan opciones
    }
  }

  private buildForm(): void {
    const groupControls: Record<string, any> = {};
    const fieldsWithDynamicRules: FormFieldConfig[] = [];

    for (const section of this.sections) {
      for (const field of section.fields) {
        if (field.dynamicRules?.length) {
          fieldsWithDynamicRules.push(field);
        }

        const validators: ValidatorFn[] = [];
        if (field.required) validators.push(Validators.required);
        if (field.pattern) validators.push(Validators.pattern(field.pattern));
        if (field.minLength) validators.push(Validators.minLength(field.minLength));
        if (field.maxLength) validators.push(Validators.maxLength(field.maxLength));
        if (field.type === 'email') validators.push(Validators.email);

        const value = this.initialData
          ? (this.initialData[field.name] ?? field.defaultValue ?? '')
          : (field.defaultValue ?? '');

        const isDisabled = Boolean(this.initialData && field.disabledOnEdit);

        groupControls[field.name] = [{ value, disabled: isDisabled }, validators];
      }
    }

    this.form = this.fb.group(groupControls);

    for (const field of fieldsWithDynamicRules) {
      const triggerField = field.dynamicRules![0].dependsOn;
      const triggerControl = this.form.get(triggerField);

      if (triggerControl) {
        this.applyDynamicRule(field, triggerControl.value);
        triggerControl.valueChanges.subscribe((newVal) => {
          this.applyDynamicRule(field, newVal);
        });
      }
    }

    for (const section of this.sections) {
      for (const field of section.fields) {
        if (field.matchField) {
          const targetControl = this.form.get(field.name);
          const sourceControl = this.form.get(field.matchField);

          if (targetControl && sourceControl) {
            const checkMatch = () => {
              if (targetControl.value && targetControl.value !== sourceControl.value) {
                targetControl.setErrors({ ...targetControl.errors, mismatch: true });
              } else if (targetControl.hasError('mismatch')) {
                const { mismatch, ...otherErrors } = targetControl.errors || {};
                targetControl.setErrors(Object.keys(otherErrors).length ? otherErrors : null);
              }
            };

            targetControl.valueChanges.subscribe(checkMatch);
            sourceControl.valueChanges.subscribe(checkMatch);
          }
        }
      }
    }
  }

  private applyDynamicRule(field: FormFieldConfig, currentDepValue: any): void {
    const control = this.form.get(field.name);
    if (!control || !field.dynamicRules) return;

    const matchedRule = field.dynamicRules.find((r) => r.whenValue === currentDepValue);
    const validators: ValidatorFn[] = [];

    if (field.required) validators.push(Validators.required);

    if (matchedRule) {
      validators.push(Validators.pattern(matchedRule.pattern));
      field.patternMessage = matchedRule.patternMessage;
      if (matchedRule.maxLength) field.maxLength = matchedRule.maxLength;
      if (matchedRule.placeholder) field.placeholder = matchedRule.placeholder;
    } else {
      if (field.pattern) validators.push(Validators.pattern(field.pattern));
      if (field.maxLength) field.maxLength = field.maxLength;
    }

    control.setValidators(validators);
    control.updateValueAndValidity({ emitEvent: false });
  }

  // Navegación del Wizard
  nextStep(): void {
    const currentSection = this.sections[this.currentStepIndex];
    if (!currentSection) return;

    let stepHasErrors = false;
    for (const field of currentSection.fields) {
      if (!this.isFieldVisible(field)) continue;
      const control = this.form.get(field.name);
      if (control && control.invalid) {
        control.markAsTouched();
        stepHasErrors = true;
      }
    }

    if (stepHasErrors) {
      this.toast.warning(
        'Completa este paso',
        'Verifica los campos obligatorios antes de continuar al siguiente bloque.'
      );
      return;
    }

    if (!this.isLastStep) {
      this.currentStepIndex++;
    }
  }

  prevStep(): void {
    if (!this.isFirstStep) {
      this.currentStepIndex--;
    }
  }

  goToStep(index: number): void {
    if (index <= this.currentStepIndex) {
      this.currentStepIndex = index;
    }
  }

  togglePasswordVisibility(fieldName: string): void {
    this.passwordVisibility[fieldName] = !this.passwordVisibility[fieldName];
  }

  getInputType(field: FormFieldConfig): string {
    if (field.type === 'password') {
      return this.passwordVisibility[field.name] ? 'text' : 'password';
    }
    return field.type || 'text';
  }

  onLookupSelect(field: FormFieldConfig, item: LookupItem | null): void {
    field.selectedLookupItem = item;
    const control = this.form.get(field.name);
    control?.setValue(item ? item.id : '');
    control?.markAsTouched();
  }

  campoInvalido(name: string): boolean {
    const control = this.form.get(name);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  getErrorMessage(field: FormFieldConfig): string {
    const control = this.form.get(field.name);
    if (!control?.errors) return '';

    if (control.errors['required']) return 'Este campo es obligatorio.';
    if (control.errors['pattern']) return field.patternMessage || 'El formato ingresado no es válido.';
    if (control.errors['email']) return 'Ingresa un correo electrónico válido.';
    if (control.errors['minlength']) return `Mínimo ${control.errors['minlength'].requiredLength} caracteres.`;
    if (control.errors['mismatch']) return field.matchMessage || 'Los valores no coinciden.';
    return 'Verifica este campo.';
  }

  isFieldVisible(field: FormFieldConfig): boolean {
    if (!field.visibleWhen) return true;
    const depControl = this.form?.get(field.visibleWhen.field);
    return depControl ? depControl.value === field.visibleWhen.equals : true;
  }

  onSubmit(): void {
    if (this.wizardMode && !this.isLastStep) {
      this.nextStep();
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const cleanPayload: Record<string, any> = {};

    for (const key of Object.keys(raw)) {
      const val = raw[key];
      cleanPayload[key] = typeof val === 'string' ? val.trim() : val;
    }
 
    if (this.initialData) {
      const huboCambios = Object.keys(cleanPayload).some(
        (key) => String(cleanPayload[key] ?? '') !== String(this.initialData![key] ?? '').trim()
      );

      if (!huboCambios) {
        this.toast.info(
          'Sin cambios detectados',
          'No has modificado ningún dato en el formulario.'
        );
        return;
      }
    }

    this.formSubmit.emit(cleanPayload);
  }
}
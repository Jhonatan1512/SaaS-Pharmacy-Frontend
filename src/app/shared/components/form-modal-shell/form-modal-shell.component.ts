import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-modal-shell',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form-modal-shell.component.html',
  styleUrl: './form-modal-shell.component.css',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class FormModalShellComponent {
  @Input() kicker: string = 'GESTIÓN DEL SISTEMA';
  @Input() title: string = '';
  @Input() icon: string = 'edit_square';
  @Input() submitLabel: string = 'Guardar';
  @Input() savingLabel: string = 'Guardando...';
  @Input() isSaving: boolean = false;
  @Input() maxWidth: string = '720px';
  @Input() hideFooter: boolean = false;

  @Output() closeModal = new EventEmitter<void>();
  @Output() submitForm = new EventEmitter<void>();

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget && !this.isSaving) {
      this.closeModal.emit();
    }
  }

  onEscape(): void {
    if (!this.isSaving) {
      this.closeModal.emit();
    }
  }
}
import { Injectable, signal } from '@angular/core';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger' | 'warning' | 'primary';
  icon?: string;
}

interface ConfirmState extends ConfirmOptions {
  resolve: (result: boolean) => void;
}

@Injectable({
  providedIn: 'root',
})
export class ConfirmDialogService {
  private readonly _state = signal<ConfirmState | null>(null);
  readonly state = this._state.asReadonly();

  confirm(options: ConfirmOptions): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this._state.set({
        confirmLabel: 'Confirmar',
        cancelLabel: 'Cancelar',
        tone: 'primary',
        icon: 'help',
        ...options,
        resolve,
      });
    });
  }

  respond(result: boolean): void {
    const current = this._state();
    if (current) {
      current.resolve(result);
      this._state.set(null);
    }
  }
}
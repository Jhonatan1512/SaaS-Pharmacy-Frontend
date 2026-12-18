import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormModalShellComponent } from '../../../../shared/components/form-modal-shell/form-modal-shell.component';
import { SedeServiceService } from '../../../sedes/services/sede.service.service';
import { SerieComprobanteService } from '../../services/serie-comprobante.service';
import { TipoComprobanteEnum } from '../../models/serie-comprobante.model'; 
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-serie-comprobantes-register-model',
  standalone: true, 
  imports: [CommonModule, FormsModule, FormModalShellComponent],
  templateUrl: './serie-comprobantes-register-model.component.html',
  styleUrl: './serie-comprobantes-register-model.component.css'
})
export class SerieComprobantesRegisterModelComponent {
  private readonly sedeService = inject(SedeServiceService);
  private readonly serieService = inject(SerieComprobanteService);
  private readonly toast = inject(ToastService);

  @Output() closeModal = new EventEmitter<void>();
  @Output() serieCreada = new EventEmitter<void>();

  readonly tiposComprobante = [
    { value: TipoComprobanteEnum.Boleta, label: 'Boleta' },
    { value: TipoComprobanteEnum.Factura, label: 'Factura' },
  ];

  isSaving = false;

  sede: any = null;
  busquedaSede = '';
  resultadosSede: any[] = [];
  isBuscandoSede = false;
  mostrarResultadosSede = false;

  tipoComprobante: TipoComprobanteEnum = TipoComprobanteEnum.Boleta;

  buscarSedes(): void {
    const q = this.busquedaSede.trim().toLowerCase();
    this.isBuscandoSede = true;
    this.mostrarResultadosSede = true;

    this.sedeService.listSedes().subscribe({
      next: (data: any[]) => {
        this.resultadosSede = data.filter(
          (s) => s.activa !== false && (!q || s.nombre?.toLowerCase().includes(q))
        );
        this.isBuscandoSede = false;
      },
      error: () => {
        this.isBuscandoSede = false;
        this.toast.error('Error', 'No se pudo buscar la sede.');
      },
    });
  }

  seleccionarSede(sede: any): void {
    this.sede = sede;
    this.mostrarResultadosSede = false;
  }

  guardar(): void {
    if (!this.sede) {
      this.toast.warning('Sede requerida', 'Busca y selecciona una sede.');
      return;
    }

    this.isSaving = true;
    this.serieService
      .crearSerie({
        sedeId: this.sede.id,
        tipoComprobante: Number(this.tipoComprobante) as TipoComprobanteEnum,
      })
      .subscribe({
        next: () => {
          this.isSaving = false;
          const tipoLabel = this.tipoComprobante === TipoComprobanteEnum.Boleta ? 'Boleta' : 'Factura';
          this.toast.success('Serie registrada', `Se creó la serie de ${tipoLabel} para ${this.sede.nombre}.`);
          this.serieCreada.emit();
        },
        error: (err) => {
          this.isSaving = false;
          this.toast.error('Error al registrar', err?.error?.message || 'No se pudo crear la serie de comprobante.');
        },
      });
  }
}

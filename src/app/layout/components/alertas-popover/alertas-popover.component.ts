import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import {
  AlertaStockBajoCentral,
  AlertasAlmacenCentralResponse,
} from '../../../features/inventario-central/models/alertas-almacen.model';

@Component({
  selector: 'app-alertas-popover',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './alertas-popover.component.html',
  styleUrl: './alertas-popover.component.css',
})
export class AlertasPopoverComponent {
  @Input() alertas: AlertasAlmacenCentralResponse | null = null;
  @Input() diasAnticipacion = 90;
  @Input() isLoading = false;

  @Output() diasChange = new EventEmitter<number>();
  @Output() irAInventario = new EventEmitter<AlertaStockBajoCentral | void>();
  @Output() closePopover = new EventEmitter<void>();
 
  tabActiva: 'stock' | 'vencimiento' = 'stock';
  readonly horizontesDisponibles = [30, 60, 90, 180];

  seleccionarTab(tab: 'stock' | 'vencimiento'): void {
    this.tabActiva = tab;
  }

  onCambiarDias(event: Event): void {
    const dias = Number((event.target as HTMLSelectElement).value);
    this.diasChange.emit(dias);
  }

  formatearDiasVencimiento(diasRestantes: number): string {
    if (diasRestantes < 0) return `Vencido (${Math.abs(diasRestantes)}d)`;
    if (diasRestantes === 0) return 'Vence hoy';
    return `En ${diasRestantes}d`;
  }
}
import { Injectable, computed, inject, signal } from '@angular/core';
import { InventarioCentralService } from './inventario-central.service';
import { AlertasAlmacenCentralResponse } from '../models/alertas-almacen.model';

@Injectable({ providedIn: 'root' })
export class AlertasAlmacenStore {
  private readonly inventarioService = inject(InventarioCentralService);

  readonly alertas = signal<AlertasAlmacenCentralResponse | null>(null);
  readonly diasAnticipacion = signal<number>(90);
  readonly isLoading = signal<boolean>(false);

  readonly totalAlertas = computed(() => {
    const data = this.alertas();
    if (!data) return 0;
    return data.totalProductosStockBajo + data.totalLotesPorVencer;
  });

  cargarAlertas(dias: number = this.diasAnticipacion()): void {
    this.diasAnticipacion.set(dias);
    this.isLoading.set(true);

    this.inventarioService.obtenerAlertas(dias).subscribe({
      next: (res) => {
        this.alertas.set(res);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }
}
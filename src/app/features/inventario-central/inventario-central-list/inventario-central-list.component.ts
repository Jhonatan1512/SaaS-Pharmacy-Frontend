import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { InventarioAlmacenModalComponent } from '../components/inventario-almacen-modal/inventario-almacen-modal.component';
import {
  INVENTARIO_CENTRAL_ACTIONS,
  INVENTARIO_CENTRAL_COLUMNS,
  INVENTARIO_CENTRAL_SEARCHABLE_KEYS,
} from '../config/inventario-central-table.config';

@Component({
  selector: 'app-inventario-central-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, InventarioAlmacenModalComponent], 
  templateUrl: './inventario-central-list.component.html',
  styleUrl: './inventario-central-list.component.css',
})
export class InventarioCentralListComponent {
  readonly columns = INVENTARIO_CENTRAL_COLUMNS;
  readonly actions = INVENTARIO_CENTRAL_ACTIONS;
  readonly searchableKeys = INVENTARIO_CENTRAL_SEARCHABLE_KEYS;

  isModalIngresoOpen = false;

  filtroStock: 'Todos' | 'Optimo' | 'StockBajo' | 'Agotado' = 'Todos';

  listaInventario: any[] = [
    {
      id: '91b2c3d4-e5f6-47a8-9b0c-1d2e3f4a5b6c',
      stockFisicoUnidades: 420,
      stockMinimoUnidades: 70,
      stockFisicoTexto: '420 und.',
      stockMinimoTexto: '70 und.',
      fechaUltimaActualizacion: '2026-12-10T09:15:00',
      codigoLote: 'LT-2026-089A',
      nombreComercial: 'Amoxicilina + Ácido Clavulánico 875/125 mg',
      principioActivo: 'Amoxicilina / Ácido Clavulánico',
      fechaVencimientoTexto: '30/05/2028',
      costoUnitario: 1.85,
      nivelStockTexto: 'Optimo',
      detalleLote: {
        id: '3a9c8e12-4b11-4f88-9012-778899aabbcc',
        codigoLote: 'LT-2026-089A',
        fechaVencimiento: '2028-05-30T00:00:00',
        precioCostoUnitario: 1.85,
      },
      detalleProducto: {
        id: '8f14e45f-ea71-4c2b-9d1a-01a2b3c4d5e6',
        nombreComercial: 'Amoxicilina + Ácido Clavulánico 875/125 mg',
        principioActivo: 'Amoxicilina / Ácido Clavulánico',
        presentacion: 'Caja x 14 Tabletas Recubiertas',
        registroSanitario: 'EN-04821',
      },
    },
  ];

  get inventarioFiltrado(): any[] {
    if (this.filtroStock === 'Todos') return this.listaInventario;
    return this.listaInventario.filter((i) => i.nivelStockTexto === this.filtroStock);
  }

  get totalUnidadesFisicas(): number {
    return this.listaInventario.reduce((acc, item) => acc + item.stockFisicoUnidades, 0);
  }

  abrirModalIngreso(): void {
    this.isModalIngresoOpen = true;
  }

  closeModalIngreso(): void {
    this.isModalIngresoOpen = false;
  }

  onIngresoRegistrado(): void {
    this.isModalIngresoOpen = false;
    // Aquí recargaremos el inventario desde el backend
  }

  onTableAction(event: { actionId: string; row: any }): void {
    // Se conectará a detalle completo o ajuste de stock
  }
}
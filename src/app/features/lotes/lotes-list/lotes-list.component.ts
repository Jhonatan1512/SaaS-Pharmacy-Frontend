import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import {
  LOTE_SEARCHABLE_KEYS,
  LOTE_TABLE_ACTIONS,
  LOTE_TABLE_COLUMNS,
} from '../config/lote-table.config';

@Component({
  selector: 'app-lotes-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './lotes-list.component.html',
  styleUrl: './lotes-list.component.css',
})
export class LotesListComponent {
  readonly columns = LOTE_TABLE_COLUMNS;
  readonly actions = LOTE_TABLE_ACTIONS;
  readonly searchableKeys = LOTE_SEARCHABLE_KEYS;

  filtroVigencia: 'Todos' | 'Vigente' | 'PorVencer' | 'Vencido' = 'Todos';

  listaLotes: any[] = [
    {
      id: '3a9c8e12-4b11-4f88-9012-778899aabbcc',
      productoId: '8f14e45f-ea71-4c2b-9d1a-01a2b3c4d5e6',
      codigoLote: 'LT-2026-089A',
      productoNombre: 'Amoxicilina + Ácido Clavulánico 875/125 mg',
      productoPresentacion: 'Caja x 14 Tabletas Recubiertas',
      fechaVencimiento: '2028-05-30T00:00:00',
      fechaVencimientoTexto: '30/05/2028',
      precioCostoUnitario: 1.85,
      fechaCreacion: '2026-12-01T10:30:00',
      fechaCreacionTexto: '01/12/2026',
      vigenciaTexto: 'Vigente',
    },
  ];

  get lotesFiltrados(): any[] {
    if (this.filtroVigencia === 'Todos') return this.listaLotes;
    return this.listaLotes.filter((l) => l.vigenciaTexto === this.filtroVigencia);
  }

  onTableAction(event: { actionId: string; row: any }): void {
    // Se conectará a edición de lote o consulta de kardex
  }
}
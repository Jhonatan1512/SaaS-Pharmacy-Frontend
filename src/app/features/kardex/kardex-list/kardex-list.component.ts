import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import {
  KARDEX_SEARCHABLE_KEYS,
  KARDEX_TABLE_ACTIONS,
  KARDEX_TABLE_COLUMNS,
} from '../config/kardex-table.config';

@Component({
  selector: 'app-kardex-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './kardex-list.component.html',
  styleUrl: './kardex-list.component.css',
})
export class KardexListComponent {
  readonly columns = KARDEX_TABLE_COLUMNS;
  readonly actions = KARDEX_TABLE_ACTIONS;
  readonly searchableKeys = KARDEX_SEARCHABLE_KEYS;

  filtroMovimiento: 'Todos' | 'INGRESO' | 'SALIDA' = 'Todos';

  listaKardex: any[] = [
    {
      id: 'c4d5e6f7-a8b9-4c0d-1e2f-3a4b5c6d7e8f',
      sedeId: '11111111-2222-3333-4444-555566667777',
      nombreSede: 'Almacén Central - Trujillo',
      loteId: '3a9c8e12-4b11-4f88-9012-778899aabbcc',
      codigoLote: 'LT-2026-089A',
      tipoMovimiento: 'INGRESO_COMPRA',
      cantidadUnidades: 420,
      cantidadTexto: '+420 und.',
      stockAnteriorUnidades: 0,
      stockNuevoUnidades: 420,
      saldoTexto: '0 → 420 und.',
      fecha: '2026-12-10T09:15:00',
      fechaTexto: '10/12/2026 09:15',
      precioCostoUnitario: 1.85,
    },
  ];
 
  get kardexFiltrado(): any[] {
    if (this.filtroMovimiento === 'Todos') return this.listaKardex;
    return this.listaKardex.filter((k) => k.tipoMovimiento.includes(this.filtroMovimiento));
  }

  onTableAction(event: { actionId: string; row: any }): void {
    // Se conectará al detalle del movimiento
  }
}
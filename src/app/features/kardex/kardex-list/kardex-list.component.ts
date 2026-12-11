import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { KardexService } from '../services/kardex.service';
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
export class KardexListComponent implements OnInit {
  readonly columns = KARDEX_TABLE_COLUMNS;
  readonly actions = KARDEX_TABLE_ACTIONS;
  readonly searchableKeys = KARDEX_SEARCHABLE_KEYS;

  private readonly kardexService = inject(KardexService);

  filtroMovimiento: 'Todos' | 'INGRESO' | 'SALIDA' = 'Todos';

  listaKardex: any[] = [];

  ngOnInit(): void {
    this.mostrarRegistros();
  }

  mostrarRegistros(): void {
    this.kardexService.mostrarRegistrosKardex().subscribe({
      next: (data) => {
        this.listaKardex = data.map((item: any) => {
          const tipoNormalizado = this.normalizarTipoMovimiento(item.tipoMovimiento);
          const esIngreso = tipoNormalizado === 'INGRESO_LOTE';

          return {
            ...item,
            tipoMovimiento: tipoNormalizado,
            cantidadTexto: `${esIngreso ? '+' : '-'}${item.cantidadUnidades} und.`,
          };
        });
      },
    });
  }

  private normalizarTipoMovimiento(raw: string): string {
    const limpio = (raw || '').trim().toUpperCase();

    if (limpio.includes('INGRESO')) return 'INGRESO_LOTE';
    if (limpio.includes('SALIDA')) return 'SALIDA_LOTE';
    if (limpio.includes('VENTA')) return 'VENTA';
    if (limpio.includes('MERMA')) return 'MERMA';
    if (limpio.includes('AJUSTE')) return 'AJUSTE_NEGATIVO';

    return limpio.replace(/\s+/g, '_');
  }
 
  get kardexFiltrado(): any[] {
    if (this.filtroMovimiento === 'Todos') return this.listaKardex;
    if (this.filtroMovimiento === 'INGRESO') {
      return this.listaKardex.filter((k) => k.tipoMovimiento.startsWith('INGRESO'));
    }
    return this.listaKardex.filter((k) => !k.tipoMovimiento.startsWith('INGRESO'));
  }

  onTableAction(event: { actionId: string; row: any }): void {
    // Se conectará al detalle del movimiento
  }
}
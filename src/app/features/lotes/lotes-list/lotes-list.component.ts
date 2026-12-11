import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { LotesService } from '../services/lotes.service';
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
export class LotesListComponent implements OnInit {
  readonly columns = LOTE_TABLE_COLUMNS;
  readonly actions = LOTE_TABLE_ACTIONS;
  readonly searchableKeys = LOTE_SEARCHABLE_KEYS;

  private readonly loteService = inject(LotesService);

  filtroVigencia: 'Todos' | 'Vigente' | 'PorVencer' | 'Vencido' = 'Todos';

  listaLotes: any[] = [];

  ngOnInit(): void {
    this.mostrarLotes(); 
  }

  mostrarLotes(){
    this.loteService.listarLotes().subscribe({
      next: (data) => {
        this.listaLotes = data.map((item:any) => ({
          ...item,
          fechaVencimiento: item.fechaVencimiento
            ? item.fechaVencimiento.substring(10, 2)
            : null,
          fechaCreacion: item.fechaCreacion
            ? item.fechaCreacion.substring(10, 2)
            : null,          
        }));
        
      }
    })
  }

  get lotesFiltrados(): any[] {
    if (this.filtroVigencia === 'Todos') return this.listaLotes;
    return this.listaLotes.filter((l) => l.vigenciaTexto === this.filtroVigencia);
  }

  onTableAction(event: { actionId: string; row: any }): void {
    // Se conectará a edición de lote o consulta de kardex
  }
}
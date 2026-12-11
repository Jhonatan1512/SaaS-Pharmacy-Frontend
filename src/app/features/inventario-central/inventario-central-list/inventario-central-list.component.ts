import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { InventarioAlmacenModalComponent } from '../components/inventario-almacen-modal/inventario-almacen-modal.component';
import { InventarioCentralService } from '../services/inventario-central.service';
import { IngresoLoteModalComponent } from '../components/ingreso-lote-modal/ingreso-lote-modal.component';
import {
  INVENTARIO_CENTRAL_ACTIONS,
  INVENTARIO_CENTRAL_COLUMNS,
  INVENTARIO_CENTRAL_SEARCHABLE_KEYS,
} from '../config/inventario-central-table.config';
import { AlertasAlmacenCentralResponse, AlertaStockBajoCentral } from '../models/alertas-almacen.model';

@Component({
  selector: 'app-inventario-central-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, InventarioAlmacenModalComponent, 
    IngresoLoteModalComponent],  
  templateUrl: './inventario-central-list.component.html',
  styleUrl: './inventario-central-list.component.css', 
}) 
export class InventarioCentralListComponent implements OnInit {
  readonly columns = INVENTARIO_CENTRAL_COLUMNS;
  readonly actions = INVENTARIO_CENTRAL_ACTIONS;
  readonly searchableKeys = INVENTARIO_CENTRAL_SEARCHABLE_KEYS;
  private readonly inventarioService = inject(InventarioCentralService);

  isModalIngresoOpen = false;
  isModalLoteExistenteOpen = false;

  filtroStock: 'Todos' | 'Optimo' | 'StockBajo' | 'Agotado' = 'Todos';

  listaInventario: any[] = [];

  ngOnInit(): void {
    this.obtenerRegistrosAlmacen();
  }

  obtenerRegistrosAlmacen() {
    this.inventarioService.listaRegistros().subscribe({
      next: (data) => {
        this.listaInventario = data.map((item: any) => ({
          ...item,
          fechaVencimiento: item.fechaVencimiento
            ? item.fechaVencimiento.substring(0, 10)
            : null
        }));
      }
    });
  }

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
    this.obtenerRegistrosAlmacen();
  }

  onTableAction(event: { actionId: string; row: any }): void {
    // Se conectará a detalle completo o ajuste de stock
  }

  abrirModalLoteExistente(): void {
    this.isModalLoteExistenteOpen = true;
  }

  closeModalLoteExistente(): void {
    this.isModalLoteExistenteOpen = false;
  }

  onLoteExistenteRegistrado(): void {
    this.isModalLoteExistenteOpen = false;
    this.obtenerRegistrosAlmacen();
  }
}
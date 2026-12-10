import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import {
  PRODUCTO_SEARCHABLE_KEYS,
  PRODUCTO_TABLE_ACTIONS,
  PRODUCTO_TABLE_COLUMNS,
} from '../config/producto-table.config';

@Component({
  selector: 'app-productos-list', 
  standalone: true,
  imports: [CommonModule, DataTableComponent], 
  templateUrl: './productos-list.component.html',
  styleUrl: './productos-list.component.css',
})
export class ProductosListComponent {
  readonly columns = PRODUCTO_TABLE_COLUMNS;
  readonly actions = PRODUCTO_TABLE_ACTIONS;
  readonly searchableKeys = PRODUCTO_SEARCHABLE_KEYS;

  filtroEstado: 'Todos' | 'Activo' | 'Inactivo' = 'Todos';

  listaProductos: any[] = [
    {
      id: '8f14e45f-ea71-4c2b-9d1a-01a2b3c4d5e6',
      codigoBarras: '7750123456789',
      codigoProductoSunat: '51101501',
      codigoMostrar: '7750123456789',
      nombreComercial: 'Amoxicilina + Ácido Clavulánico 875/125 mg',
      principioActivo: 'Amoxicilina / Ácido Clavulánico',
      presentacion: 'Caja x 14 Tabletas Recubiertas',
      registroSanitario: 'RS: EN-04821',
      esPsicotropico: false,
      controlTexto: 'Estandar',
      tipoAfectacionIgvDefault: '10',
      unidadesPorCaja: 14,
      unidadesPorBlister: 7,
      precioCaja: 42.0,
      precioBlister: 21.5,
      precioUnidad: 3.2,
      activo: true,
      estadoTexto: 'Activo',
      fechaCreacion: '2026-12-01T10:30:00',
    },
  ];

  get productosFiltrados(): any[] {
    if (this.filtroEstado === 'Todos') return this.listaProductos;
    return this.listaProductos.filter((p) => p.estadoTexto === this.filtroEstado);
  }

  get totalActivos(): number {
    return this.listaProductos.filter((p) => p.estadoTexto === 'Activo').length;
  }

  onTableAction(event: { actionId: string; row: any }): void {
    // Se conectará a ficha técnica, edición y toggle de estado
  }
}
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { ProductoService } from '../services/producto.service';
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
export class ProductosListComponent implements OnInit {
  readonly columns = PRODUCTO_TABLE_COLUMNS;
  readonly actions = PRODUCTO_TABLE_ACTIONS;
  readonly searchableKeys = PRODUCTO_SEARCHABLE_KEYS;
 
  private readonly productoService = inject(ProductoService);

  filtroEstado: 'Todos' | 'Activo' | 'Inactivo' = 'Todos';

  listaProductos: any[] = [];

  ngOnInit(): void {
    this.mostrarProductos();
  }

  mostrarProductos(){
    this.productoService.listarProductos().subscribe({
      next: (data) => {
        this.listaProductos = data.map((u: any) => ({
          ...u,
          esPsicotropico: u.esPsicotropico === true ? 'Psicotropico' : 'Estandar',
          activo: u.activo === false ? 'Inactivo' : 'Activo'
        }));
      }
    })
  }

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
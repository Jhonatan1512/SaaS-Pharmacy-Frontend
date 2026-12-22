import { Component, inject, OnInit } from '@angular/core';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { CommonModule } from '@angular/common';
import { SedeServiceService } from '../../sedes/services/sede.service.service';
import { ProductosConfigRegisterModelComponent } from '../components/productos-config-register-model/productos-config-register-model.component';
import { ProductConfigServiceService } from '../services/product-config-service.service';
import { PRODUCTOCONFIG_TABLE_COLUMNS,
         TABLE_ACTIONS,
         PRODUCTO_SEARCHABLE_KEYS
 } from '../config/productoConfig-table.config';

@Component({
  selector: 'app-productos-config-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, ProductosConfigRegisterModelComponent], 
  templateUrl: './productos-config-list.component.html',
  styleUrl: './productos-config-list.component.css'
})
export class ProductosConfigListComponent implements OnInit {
  readonly columns = PRODUCTOCONFIG_TABLE_COLUMNS;
  readonly actions = TABLE_ACTIONS;
  readonly searchableKeys = PRODUCTO_SEARCHABLE_KEYS;

  private readonly sedeService = inject(SedeServiceService);
  private readonly configService = inject(ProductConfigServiceService);

  filtroConfig = '';
  listaConfiguraciones: any[] = [];

  isModalAgregarOpen: boolean = false;

  listaSedes: any[] = [];

  ngOnInit(): void {
    this.obtenerSedes();
  }

  onTableAction(event: { actionId: string; row: any }): void {
    if (event.actionId === 'edit') {
    }
  } 

  obtenerSedes(): void {
    this.sedeService.listSedes().subscribe({
      next: (data) => {
        this.listaSedes = data;
        if (data.length > 0 && !this.filtroConfig) {
          this.filtroConfig = data[0].nombre;
        }
        this.cargarConfiguraciones();
      },
    });
  }

  cargarConfiguraciones(){
    this.configService.listaConfiguraciones().subscribe({
      next: (data) => {
        this.listaConfiguraciones = data;
        console.log(data)
      }      
    })
  }

  seleccionarSedeFiltro(nombreSede: string): void {
    if (this.filtroConfig === nombreSede) return;
    this.filtroConfig = nombreSede;
    this.cargarConfiguraciones();
  }


  abrirModalCrear(): void {
    this.isModalAgregarOpen = true;
  }

  cerrarModalCrear(): void {
    this.isModalAgregarOpen = false;
  }

  onConfigCreada(): void {
    this.isModalAgregarOpen = false;
    this.cargarConfiguraciones(); 
  }
}

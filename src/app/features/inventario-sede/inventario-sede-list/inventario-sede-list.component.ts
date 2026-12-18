import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { SedeServiceService } from '../../sedes/services/sede.service.service';
import { InventarioSedeService } from '../services/inventario-sede.service';
import { InventarioSedeRegisterModelComponent } from '../components/inventario-sede-register-model/inventario-sede-register-model.component';
import { InventarioSedePreciosModalComponent } from '../components/inventario-sede-precios-modal/inventario-sede-precios-modal.component';
import { 
  INVENTARIO_SEDE_COLUMNS, 
  INVENTARIO_SEDE_ACTIONS,
  INVENTARIO_SEDE_SEARCHABLE_KEYS 
} from '../config/inventario-sede-table.config';

@Component({
  selector: 'app-inventario-sede-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, InventarioSedeRegisterModelComponent, InventarioSedePreciosModalComponent], 
  templateUrl: './inventario-sede-list.component.html',
  styleUrl: './inventario-sede-list.component.css'
}) 
export class InventarioSedeListComponent  implements OnInit{
  readonly columns = INVENTARIO_SEDE_COLUMNS;
  readonly actions = INVENTARIO_SEDE_ACTIONS;
  readonly searchableKeys = INVENTARIO_SEDE_SEARCHABLE_KEYS;

  private readonly sedeService = inject(SedeServiceService);
  private readonly inventarioSedeService = inject(InventarioSedeService);

  filtroSede: string = '';

  isModalIngresoOpen = false;

  listaInventario: any[] = [];
  listaSedes: any[] = [];
  listaSedesFiltradas: any[] = [];

  registroEditarPrecios: any | null = null;

  ngOnInit(): void { 
    this.obtenerSedes();
  }

  listaInventarioSede(): void {
    const sedeSeleccionada = this.listaSedes.find(
      sede => sede.nombre === this.filtroSede
    );

    if (!sedeSeleccionada) {
      this.listaInventario = [];
      return;
    }

    this.inventarioSedeService.listaRegistros(sedeSeleccionada.id).subscribe({
      next: (data) => {
        this.listaInventario = data;
        
      }
    });
  }

  obtenerSedes(): void {
    this.sedeService.listSedes().subscribe({
      next: (data) => {
        this.listaSedes = data;
        this.listaSedesFiltradas = data;

        if (data.length > 0 && !this.filtroSede) {
          this.filtroSede = data[0].nombre;
        }

        this.listaInventarioSede();
      }
    });
  }

  seleccionarSedeFiltro(nombreSede: string): void {
    if (this.filtroSede === nombreSede) return;
    this.filtroSede = nombreSede;
    this.listaInventarioSede();
  }

  get sedeActivaObj(): any | null {
    return this.listaSedes.find((sede) => sede.nombre === this.filtroSede) || null;
  }

  abrirModalIngreso(): void {
    this.isModalIngresoOpen = true;
  }
 
  cerrarModalIngreso(): void {
    this.isModalIngresoOpen = false;
  }

  onInventarioRegistrado(): void {
    this.isModalIngresoOpen = false;
    this.listaInventarioSede();
  }

  get inventarioFiltrado(): any[] {
    return this.listaInventario.filter(i =>
      !this.filtroSede ||
      i.nombreSede?.toLowerCase().includes(this.filtroSede.toLowerCase())
    );
  }

  get totalUnidadesFisicas(): number {
    return this.listaInventario.reduce((acc, item) => acc + item.stockFisicoUnidades, 0);
  }

  onTableAction(event: { actionId: string; row: any }): void {
    if (event.actionId === 'edit') {
      this.registroEditarPrecios = event.row;
    }
  }

  onPreciosActualizados(): void {
    this.registroEditarPrecios = null;
    this.listaInventarioSede();
  }
}

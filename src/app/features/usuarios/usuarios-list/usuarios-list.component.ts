import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { UsuarioFormModalComponent } from '../components/usuario-form-modal/usuario-form-modal.component';
import { UsuarioPasswordModalComponent } from '../components/usuario-password-modal/usuario-password-modal.component';
import { UsuarioService } from '../services/usuario.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmDialogService } from '../../../core/services/confirm-dialog.service';
import {
  USUARIO_SEARCHABLE_KEYS,
  USUARIO_TABLE_ACTIONS,
  USUARIO_TABLE_COLUMNS,
} from '../config/usuario-table.config';

@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, UsuarioFormModalComponent, UsuarioPasswordModalComponent],
  templateUrl: './usuarios-list.component.html',
  styleUrl: './usuarios-list.component.css',
})
export class UsuariosListComponent implements OnInit {
  private usuariosService = inject(UsuarioService);
  private readonly toast = inject(ToastService);
  private readonly dialogConfim = inject(ConfirmDialogService);

  readonly columns = USUARIO_TABLE_COLUMNS;
  readonly actions = USUARIO_TABLE_ACTIONS;
  readonly searchableKeys = USUARIO_SEARCHABLE_KEYS;

  filtroEstado: 'Todos' | 'Activo' | 'Inactivo' = 'Todos';
  isModalAgregarOpen: boolean = false;
  isModalPasswordOpen: boolean = false;
  usuarioSeleccionadoPassword: any = null;
  usuarioSeleccionadoParaEditar: any = null;

  listaUsuarios: any[] = [];

  ngOnInit(): void {
    this.obtenerUsuarios(); 
  }  
   
  obtenerUsuarios(): void {
    this.usuariosService.getUsers().subscribe({
      next: (data) => {
        this.listaUsuarios = data.map((u) => ({
          ...u,
          documento: u.numeroDoc,
          nombreCompleto: u.nombreCompletoRazonSocial,
          estadoTexto: u.activo === false ? 'Inactivo' : 'Activo',
        }));
      },
      error: (err) => {
        console.error('Error al cargar los usuarios:', err);
      },
    });
  }

  get usuariosFiltrados(): any[] {
    if (this.filtroEstado === 'Todos') return this.listaUsuarios;
    return this.listaUsuarios.filter((u) => u.estadoTexto === this.filtroEstado);
  }

  get totalActivos(): number {
    return this.listaUsuarios.filter((u) => u.estadoTexto === 'Activo').length;
  }

  abrirModal(): void {
    this.usuarioSeleccionadoParaEditar = null;
    this.isModalAgregarOpen = true;
  }

  abrirModalEditar(usuario: any): void {
    console.log('Usuario recibido para editar:', usuario);
    this.usuarioSeleccionadoParaEditar = usuario;
    this.isModalAgregarOpen = true; 
  }

  abrirModalPassword(usuario: any): void {
    this.usuarioSeleccionadoPassword = usuario;
    this.isModalPasswordOpen = true;
  }

  closeModalPassword(): void {
    this.isModalPasswordOpen = false;
    this.usuarioSeleccionadoPassword = null;
  }

  onTableAction(event: { actionId: string; row: any }): void {
    if (event.actionId === 'edit') {
      this.abrirModalEditar(event.row);
    } else if (event.actionId === 'password'){
      this.abrirModalPassword(event.row);
    } else if (event.actionId === 'toggle') {
      this.confirmarCambioEstado(event.row);
    }
  }

  closeModal(): void {
    this.isModalAgregarOpen = false;
  }

  onUsuarioGuardado(): void {
    this.isModalAgregarOpen = false;
    this.obtenerUsuarios();
  }

  async confirmarCambioEstado(usuario: any): Promise<void> {
    const estaActivo = usuario.estadoTexto === 'Activo';

    const confirmado = await this.dialogConfim.confirm({
      title: estaActivo ? 'Desactivar usuario' : 'Activar usuario',
      message: estaActivo
        ? `¿Estás seguro de desactivar a "${usuario.nombreCompletoRazonSocial}"? Perderá acceso inmediato al sistema.`
        : `¿Deseas reactivar el acceso al sistema para "${usuario.nombreCompletoRazonSocial}"?`,
      confirmLabel: estaActivo ? 'Sí, desactivar' : 'Sí, activar',
      tone: estaActivo ? 'danger' : 'primary',
      icon: estaActivo ? 'person_off' : 'how_to_reg',
    });

    if (!confirmado) return;

    this.usuariosService.toggleEstadoUsuario(usuario.id).subscribe({
      next: () => {
        this.toast.success(
          estaActivo ? 'Usuario desactivado' : 'Usuario activado',
          `El estado de "${usuario.nombreCompletoRazonSocial}" ahora es ${estaActivo ? 'Inactivo' : 'Activo'}.`
        );
        this.obtenerUsuarios();
      },
      error: (err) => {
        this.toast.error(
          'No se pudo cambiar el estado',
          err.error?.message || 'Ocurrió un error al actualizar el estado del usuario.'
        );
      },
    });
  }
}
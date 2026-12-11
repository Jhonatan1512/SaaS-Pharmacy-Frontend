import { Component, ElementRef, HostListener, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '../../core/auth/auth.store';
import { AlertasAlmacenStore } from '../../features/inventario-central/services/alertas-almacen.store';
import { AlertasPopoverComponent } from '../components/alertas-popover/alertas-popover.component'; 
import { AlertaStockBajoCentral } from '../../features/inventario-central/models/alertas-almacen.model';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [AlertasPopoverComponent],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
}) 
export class TopbarComponent implements OnInit {
  readonly authStore = inject(AuthStore);
  readonly alertasStore = inject(AlertasAlmacenStore);
  private readonly router = inject(Router);
  private readonly elementRef = inject(ElementRef);

  readonly isPopoverOpen = signal(false);

  ngOnInit(): void {
    this.alertasStore.cargarAlertas();
  }

  togglePopover(event: Event): void {
    event.stopPropagation();
    this.isPopoverOpen.update((v) => !v);
  }

  onCambiarDias(dias: number): void {
    this.alertasStore.cargarAlertas(dias);
  }

  onIrAInventario(alerta?: AlertaStockBajoCentral | void): void {
    this.isPopoverOpen.set(false);
    this.router.navigate(['/inventario-central'], {
      queryParams: alerta ? { reabastecerProductoId: alerta.productoId } : {},
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isPopoverOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.isPopoverOpen.set(false);
  }
}
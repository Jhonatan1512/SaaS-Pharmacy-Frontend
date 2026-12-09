import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LookupItem } from './entity-lookup.model';

@Component({
  selector: 'app-entity-lookup-field',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entity-lookup-field.component.html',
  styleUrl: './entity-lookup-field.component.css',
})
export class EntityLookupFieldComponent {
  @Input() label: string = 'Entidad';
  @Input() placeholder: string = 'Escribe para filtrar o presiona Consultar...';
  @Input() consultButtonLabel: string = 'Consultar';
  @Input() required: boolean = false;
  @Input() hasError: boolean = false;
  @Input() errorMessage: string = 'Debes seleccionar un elemento.';

  @Input() set items(value: LookupItem[]) {
    this._items.set(value ?? []);
  }
  @Input() isLoading: boolean = false;
  @Input() selectedItem: LookupItem | null = null;

  @Output() requestLoad = new EventEmitter<string>();
  @Output() itemSelected = new EventEmitter<LookupItem | null>();

  private readonly _items = signal<LookupItem[]>([]);
  readonly searchTerm = signal('');
  readonly isPanelOpen = signal(false);

  readonly filteredItems = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const list = this._items();
    if (!term) return list;

    return list.filter(
      (item) =>
        item.title.toLowerCase().includes(term) ||
        (item.code && item.code.toLowerCase().includes(term)) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(term))
    );
  });

  onConsultClick(): void {
    this.isPanelOpen.set(true);
    this.requestLoad.emit(this.searchTerm().trim());
  }

  onSearchInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.searchTerm.set(val);
    if (!this.isPanelOpen()) {
      this.isPanelOpen.set(true);
    }
    if (this._items().length === 0 && !this.isLoading) {
      this.requestLoad.emit(val.trim());
    }
  }

  select(item: LookupItem): void {
    this.itemSelected.emit(item);
    this.isPanelOpen.set(false);
    this.searchTerm.set('');
  }

  clearSelection(): void {
    this.itemSelected.emit(null);
    this.isPanelOpen.set(true);
    if (this._items().length === 0) {
      this.requestLoad.emit('');
    }
  }
}
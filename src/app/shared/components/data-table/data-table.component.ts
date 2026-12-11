import { Component, computed, input, output, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { TableAction, TableColumn } from './data-table.model';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css',
})
export class DataTableComponent<T extends Record<string, any>> {
  readonly data = input.required<T[]>();
  readonly columns = input.required<TableColumn<T>[]>();
  readonly actions = input<TableAction<T>[]>([]);
  readonly searchPlaceholder = input<string>('Filtrar registros...');
  readonly searchableKeys = input<string[]>([]);
  readonly emptyTitle = input<string>('No hay registros para mostrar');
  readonly emptySubtitle = input<string>('Ajusta los criterios de búsqueda o crea un nuevo registro.');
  readonly pageSize = input<number>(10);

  readonly actionClick = output<{ actionId: string; row: T }>();

  readonly searchTerm = signal('');
  readonly currentPage = signal(1);

  readonly filteredData = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const rows = this.data();
    if (!term) return rows;

    const keys =
      this.searchableKeys().length > 0
        ? this.searchableKeys()
        : this.columns().map((c) => c.key);

    return rows.filter((row) =>
      keys.some((key) => {
        const val = row[key];
        return val !== null && val !== undefined && String(val).toLowerCase().includes(term);
      })
    );
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredData().length / this.pageSize()))
  );

  readonly paginatedData = computed(() => {
    const page = Math.min(this.currentPage(), this.totalPages());
    const start = (page - 1) * this.pageSize();
    return this.filteredData().slice(start, start + this.pageSize());
  });

  readonly showingRange = computed(() => {
    const total = this.filteredData().length;
    if (total === 0) return '0';
    const page = Math.min(this.currentPage(), this.totalPages());
    const start = (page - 1) * this.pageSize() + 1;
    const end = Math.min(page * this.pageSize(), total);
    return `${start}–${end} de ${total}`;
  });

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  clearSearch(): void {
    this.searchTerm.set('');
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  } 

  emitAction(actionId: string, row: T): void {
    this.actionClick.emit({ actionId, row });
  }

  getBadgeInfo(
    col: TableColumn,
    value: any
  ): { label: string; tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'primary' } {
    const key = String(value ?? '');
    if (col.badgeMap && col.badgeMap[key]) {
      return col.badgeMap[key];
    }
    return { label: key || '—', tone: 'neutral' };
  }
}
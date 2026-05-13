import {
  Component, Input, Output, EventEmitter,
  ContentChild, TemplateRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { TableColumn, TableRow } from './table.model';

function createPaginatorIntl(): MatPaginatorIntl {
  const intl = new MatPaginatorIntl();
  intl.itemsPerPageLabel = 'Items per page';
  intl.nextPageLabel = '';
  intl.previousPageLabel = '';
  intl.firstPageLabel = '';
  intl.lastPageLabel = '';
  return intl;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
  ],
  providers: [{ provide: MatPaginatorIntl, useFactory: createPaginatorIntl }],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class TableComponent {
  // ── Inputs dari parent ───────────────────────────────────
  @Input() rows: TableRow[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() sortColumn: string | null = null;
  @Input() sortDirection: 'asc' | 'desc' = 'asc';
  @Input() currentPage: number = 1;
  @Input() pageSize: number = 10;
  @Input() pageSizeOptions: number[] = [10, 25, 50, 100];

  // ── Outputs ke parent ────────────────────────────────────
  @Output() sortChange = new EventEmitter<Sort>();
  @Output() pageChange = new EventEmitter<PageEvent>();

  // ── Action slot ──────────────────────────────────────────
  @ContentChild('actionCell') actionCell!: TemplateRef<{ $implicit: TableRow }>;

  // ── Displayed columns ────────────────────────────────────
  get displayedColumns(): string[] {
    const keys = this.columns.map((c) => c.key);
    return this.actionCell ? [...keys, 'action'] : keys;
  }

  get totalItems(): number {
    return this.rows.length;
  }

  get totalPages(): number {
    if (this.totalItems === 0) return 1;
    return Math.ceil(this.totalItems / this.safePageSize);
  }

  get safePageSize(): number {
    return this.pageSize > 0 ? this.pageSize : 10;
  }

  get safeCurrentPage(): number {
    return Math.min(Math.max(this.currentPage, 1), this.totalPages);
  }

  get pageIndex(): number {
    return this.safeCurrentPage - 1;
  }

  get pageStart(): number {
    if (this.totalItems === 0) return 0;
    return (this.safeCurrentPage - 1) * this.safePageSize + 1;
  }

  get pageEnd(): number {
    return Math.min(this.safeCurrentPage * this.safePageSize, this.totalItems);
  }

  // ── Sort & Paginate ──────────────────────────────────────
  get processedRows(): TableRow[] {
    const sorted = this.sortRows();
    const start = (this.safeCurrentPage - 1) * this.safePageSize;
    return sorted.slice(start, start + this.safePageSize);
  }

  private sortRows(): TableRow[] {
    if (!this.sortColumn) return this.rows;

    const col = this.sortColumn;
    const dir = this.sortDirection;

    return [...this.rows].sort((a, b) => {
      const valA = a[col];
      const valB = b[col];

      if (valA instanceof Date && valB instanceof Date) {
        return dir === 'asc'
          ? valA.getTime() - valB.getTime()
          : valB.getTime() - valA.getTime();
      }

      if (typeof valA === 'number' && typeof valB === 'number') {
        return dir === 'asc' ? valA - valB : valB - valA;
      }

      return dir === 'asc'
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
  }

  // ── Events ───────────────────────────────────────────────
  onSortChange(event: Sort): void {
    this.sortChange.emit(event);
  }

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }
}
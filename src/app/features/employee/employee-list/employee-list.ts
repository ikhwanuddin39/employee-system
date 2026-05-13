import { Component, inject, computed, effect } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, debounceTime } from 'rxjs';
import { Subject } from 'rxjs';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';

import { TableComponent } from '../../../shared/components/table/table';
import { TableColumn, TableRow } from '@shared/components/table/table.model';
import { GROUPS_DATA } from '@data/groups.data';
import { EmployeeService } from '@core/services/employee/employee.service';
import { ToastService } from '@shared/components/toast/toast.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TableComponent],
  templateUrl: './employee-list.html',
})
export class EmployeeListComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private employeeService = inject(EmployeeService);
  private toastService = inject(ToastService);

  private searchInput$ = new Subject<string>();

  readonly groups = GROUPS_DATA;
  readonly pageSizeOptions = [10, 25, 50, 100];

  constructor() {
    effect(() => {
      this.searchInput$
        .pipe(debounceTime(300))
        .subscribe((value) => this.patch({ name: value || null, page: 1 }));
    });
  }

  readonly columns: TableColumn[] = [
    { key: 'firstName', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'group', label: 'Group', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'basicSalary', label: 'Salary', sortable: true },
  ];

  // ── Baca semua state dari URL ────────────────────────────
  private queryParams = toSignal(
    this.route.queryParams.pipe(map((p) => p as Record<string, string>)),
    { initialValue: {} as Record<string, string> }
  );

  readonly searchName = computed(() => this.queryParams()['name'] ?? '');
  readonly searchGroup = computed(() => this.queryParams()['group'] ?? '');
  readonly sortColumn = computed(() => this.queryParams()['sort'] ?? null);
  readonly sortDirection = computed<'asc' | 'desc'>(() =>
    this.queryParams()['dir'] === 'desc' ? 'desc' : 'asc'
  );
  readonly currentPage = computed(() => this.toPositiveInt(this.queryParams()['page'], 1));
  readonly pageSize = computed(() => this.toPositiveInt(this.queryParams()['size'], 10));

  // ── Data ─────────────────────────────────────────────────
  private allEmployees = toSignal(
    this.employeeService.getAll(),
    { initialValue: [] }
  );

  // ── Filter ───────────────────────────────────────────────
  readonly filtered = computed<TableRow[]>(() => {
    const name = this.searchName().toLowerCase();
    const group = this.searchGroup();

    const rows = this.allEmployees().filter((e) => {
      const fullName = `${e.firstName} ${e.lastName}`.toLowerCase();
      return (!name || fullName.includes(name)) &&
        (!group || e.group === group);
    });

    // Employee doesn't have an index signature, so assert via unknown first
    return rows as unknown as TableRow[];
  });

  // ── Update URL ───────────────────────────────────────────
  private patch(params: Record<string, string | number | null>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }

  onSearchInput(value: string): void {
    this.searchInput$.next(value);
  }

  onGroupChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.setFilter('group', target.value);
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.onSearchInput(target.value);
  }

  setFilter(key: string, value: string): void {
    this.patch({ [key]: value || null, page: 1 });
  }

  onSortChange(event: Sort): void {
    this.patch({
      sort: event.active || null,
      dir: event.direction || null,
      page: 1,
    });
  }

  onPageChange(event: PageEvent): void {
    this.patch({
      page: event.pageIndex + 1,
      size: event.pageSize,
    });
  }

  // ── Navigation ───────────────────────────────────────────
  goToAdd(): void {
    this.employeeService.saveListParams(this.queryParams());
    this.router.navigate(['/employees/add']);
  }

  goToDetail(emp: string): void {
    console.log(emp);

    this.employeeService.saveListParams(this.queryParams());
    this.router.navigate(['/employees', emp], {
      queryParamsHandling: 'preserve',
    });
  }

  // ── Actions ──────────────────────────────────────────────
  onEdit(emp: TableRow): void {
    this.employeeService.saveListParams(this.queryParams());
    this.toastService.show(`Edit: ${emp['firstName']} ${emp['lastName']}`, 'warning');
  }

  onDelete(emp: TableRow): void {
    this.employeeService.saveListParams(this.queryParams());
    this.toastService.show(`Delete: ${emp['firstName']} ${emp['lastName']}`, 'danger');
  }

  private toPositiveInt(value: string | undefined, fallback: number): number {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
  }
}
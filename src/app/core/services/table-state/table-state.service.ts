import { Injectable, computed, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

export type SortDirection = 'asc' | 'desc';

export interface TableState {
   page: number;
   size: number;
   sort: string | null;
   direction: SortDirection;
   [key: string]: unknown;
}

@Injectable()
export class TableStateService {
   private router = inject(Router);
   private route = inject(ActivatedRoute);

   private queryParams = toSignal(
      this.route.queryParams.pipe(
         map((params) => params as Record<string, string>)
      ),
      { initialValue: {} as Record<string, string> }
   );

   // ── Readers ──────────────────────────────────────────────
   get(key: string): string {
      return this.queryParams()[key] ?? '';
   }

   getNumber(key: string, fallback: number): number {
      return Number(this.queryParams()[key] ?? fallback);
   }

   readonly page = computed<number>(() => {
      const value = this.queryParams()['page'];
      return value ? Number(value) : 1;
   });

   readonly size = computed<number>(() => {
      const value = this.queryParams()['size'];
      return value ? Number(value) : 10;
   });
   readonly sort = computed<string | null>(() => this.queryParams()['sort'] ?? null);
   readonly direction = computed<SortDirection>(() => {
      const value = this.queryParams()['direction'];
      return value === 'desc' ? 'desc' : 'asc';
   });

   // ── Writers ──────────────────────────────────────────────
   patch(params: Record<string, string | number | null>): void {
      this.router.navigate([], {
         relativeTo: this.route,
         queryParams: params,
         queryParamsHandling: 'merge',
      });
   }

   setPage(page: number): void {
      this.patch({ page });
   }

   setSize(size: number): void {
      this.patch({ size, page: 1 });
   }

   setSort(column: string): void {
      const isSame = this.sort() === column;
      const direction: SortDirection = isSame && this.direction() === 'asc' ? 'desc' : 'asc';
      this.patch({ sort: column, direction, page: 1 });
   }

   setFilter(key: string, value: string): void {
      this.patch({ [key]: value || null, page: 1 });
   }

   reset(): void {
      this.patch({ page: null, size: null, sort: null, direction: null });
   }


}
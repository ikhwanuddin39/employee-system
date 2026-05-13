import { Component, inject, signal, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';

import { Employee } from '@models/employee.model';
import { EmployeeService } from '@core/services/employee/employee.service';
import { CurrencyIdrPipe } from '@shared/pipes/currency-idr-pipe';
import { ToastService } from '@shared/components/toast/toast.service';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [DatePipe, CurrencyIdrPipe],
  templateUrl: './employee-detail.html',
})
export class EmployeeDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeeService = inject(EmployeeService);
  private toastService = inject(ToastService);

  readonly employee = signal<Employee | null>(null);
  readonly isDeleting = signal(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.goBack();
      return;
    }

    this.employeeService.getById(id).subscribe({
      next: (data) => this.employee.set(data),
      error: () => this.goBack(),
    });
  }

  goBack(): void {
    this.router.navigate(['/employees'], {
      queryParamsHandling: 'preserve',
    });
  }

  onEdit(): void {
    const employee = this.employee();
    if (employee?.id) {
      console.log('toast', employee.id);

      this.toastService.show(`Edit: ${employee.firstName} ${employee.lastName}`, 'warning');
      // this.router.navigate(['/employees', employee.id, 'edit']);
    }
  }

  onDelete(): void {
    if (confirm('Hapus karyawan ini? Aksi ini tidak dapat dibatalkan.')) {
      const employee = this.employee();
      if (employee?.id) {
        this.isDeleting.set(true);
        this.employeeService.delete(employee.id).subscribe({
          next: () => {
            this.toastService.show(`Delete: ${employee.firstName} ${employee.lastName}`, 'danger');
            this.router.navigate(['/employees']);
          },
          error: () => {
            this.isDeleting.set(false);
          },
        });
      }
    }
  }
}
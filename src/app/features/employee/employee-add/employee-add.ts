import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from '@core/services/employee/employee.service';

import { EmployeeFormComponent, EmployeeFormValue } from '../../../shared/components/employee-form/employee-form';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [EmployeeFormComponent],
  templateUrl: './employee-add.html',
})
export class EmployeeAddComponent {
  private router = inject(Router);
  private employeeService = inject(EmployeeService);

  onSave(value: EmployeeFormValue): void {
    this.employeeService.create(value).subscribe(() => {
      this.router.navigate(['/employees']);
    });
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }
}
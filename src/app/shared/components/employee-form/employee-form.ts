import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output, computed, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Observable, startWith, map } from 'rxjs';

import { Employee } from '@models/employee.model';
import { GROUPS_DATA } from '@data/groups.data';

function maxDateToday(control: AbstractControl) {
  if (!control.value) return null;
  const selected = new Date(control.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selected > today ? { maxDateToday: true } : null;
}

export type EmployeeFormValue = Omit<Employee, 'id'>;

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatAutocompleteModule, MatFormFieldModule, MatInputModule],
  templateUrl: './employee-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeFormComponent implements OnInit {
  private fb = new FormBuilder();

  // ── Inputs ───────────────────────────────────────────────
  @Input() employee: Employee | null = null;
  @Input() mode: 'add' | 'edit' = 'add';

  // ── Outputs ──────────────────────────────────────────────
  @Output() save = new EventEmitter<EmployeeFormValue>();
  @Output() cancel = new EventEmitter<void>();

  // ── Static data ──────────────────────────────────────────
  readonly groups = GROUPS_DATA;
  readonly statuses = ['Active', 'Inactive'];
  readonly today = new Date().toISOString().split('T')[0];
  readonly groupSearch = signal('');

  readonly filteredGroups = computed(() => {
    const query = this.groupSearch().trim().toLowerCase();

    if (!query) {
      return this.groups;
    }

    return this.groups.filter((group) => group.toLowerCase().includes(query));
  });

  filteredGroups$!: Observable<string[]>;

  // ── Form ─────────────────────────────────────────────────
  readonly form = this.fb.group({
    username: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    birthDate: ['', [Validators.required, maxDateToday]],
    basicSalary: [null as number | null, [Validators.required, Validators.min(0)]],
    status: ['', Validators.required],
    group: ['', Validators.required],
    description: ['', Validators.required],
  });

  ngOnInit(): void {
    // Pre-fill form jika mode edit
    if (this.employee) {
      this.form.patchValue({
        ...this.employee,
        birthDate: this.employee.birthDate.toISOString().split('T')[0],
      });
    }

    // Setup Material autocomplete filtering for `group` control
    const groupControl = this.form.get('group') as FormControl;
    this.filteredGroups$ = groupControl.valueChanges.pipe(
      startWith(groupControl.value || ''),
      map((value) => (typeof value === 'string' ? value : String(value))),
      map((val) => val.trim().toLowerCase()),
      map((q) => (q ? this.groups.filter((g) => g.toLowerCase().includes(q)) : this.groups))
    );
  }

  // ── Helpers ──────────────────────────────────────────────
  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control?.touched);
  }

  hasError(field: string, error: string): boolean {
    const control = this.form.get(field);
    return !!(control?.touched && control?.hasError(error));
  }

  // ── Actions ──────────────────────────────────────────────
  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    this.save.emit({
      username: value.username!,
      firstName: value.firstName!,
      lastName: value.lastName!,
      email: value.email!,
      birthDate: new Date(value.birthDate!),
      basicSalary: value.basicSalary!,
      status: value.status as 'Active' | 'Inactive',
      group: value.group!,
      description: value.description!,
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }

  onGroupSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.groupSearch.set(target.value);
  }
}
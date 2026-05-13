import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, map, Observable, of, throwError } from 'rxjs';
import { Employee } from '@models/employee.model';
import { EMPLOYEES_DATA } from '@data/employees.data';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private employeesSubject = new BehaviorSubject<Employee[]>([...EMPLOYEES_DATA]);
  private readonly STORAGE_KEY = 'employee_list_params';

  readonly listParams = signal<Record<string, string>>(
    this.loadParams()
  );

  saveListParams(params: Record<string, string>): void {
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(params));
    this.listParams.set(params);
  }

  private loadParams(): Record<string, string> {
    try {
      const stored = sessionStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  }

  getAll(): Observable<Employee[]> {
    return this.employeesSubject.asObservable();
  }

  getById(id: string): Observable<Employee> {
    const employee = this.employeesSubject.getValue().find((e) => e.id === id);

    if (!employee) {
      return throwError(() => new Error(`Employee with id "${id}" not found`));
    }

    return of(employee);
  }

  create(payload: Omit<Employee, 'id'>): Observable<Employee> {
    const newEmployee: Employee = {
      ...payload,
      id: crypto.randomUUID(),
    };

    this.employeesSubject.next([newEmployee, ...this.employeesSubject.getValue()]);

    return of(newEmployee);
  }

  update(id: string, payload: Partial<Omit<Employee, 'id'>>): Observable<Employee> {
    const current = this.employeesSubject.getValue();
    const index = current.findIndex((e) => e.id === id);

    if (index === -1) {
      return throwError(() => new Error(`Employee with id "${id}" not found`));
    }

    const updated: Employee = { ...current[index], ...payload };
    const next = [...current];
    next[index] = updated;
    this.employeesSubject.next(next);

    return of(updated);
  }

  delete(id: string): Observable<void> {
    const current = this.employeesSubject.getValue();
    const exists = current.some((e) => e.id === id);

    if (!exists) {
      return throwError(() => new Error(`Employee with id "${id}" not found`));
    }

    this.employeesSubject.next(current.filter((e) => e.id !== id));

    return of(void 0);
  }
}
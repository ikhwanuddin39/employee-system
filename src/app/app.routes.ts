import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { MainLayout } from './shared/layout/main-layout/main-layout';

export const routes: Routes = [
   {
      path: '',
      redirectTo: 'login',
      pathMatch: 'full',
   },
   {
      path: 'login',
      loadComponent: () =>
         import('./features/auth/login/login').then(
            (m) => m.Login
         ),
   },
   {
      path: '',
      component: MainLayout,
      canActivate: [authGuard],
      children: [
         {
            path: '',
            redirectTo: 'employees',
            pathMatch: 'full',
         },
         {
            path: 'employees',
            loadComponent: () =>
               import('./features/employee/employee-list/employee-list').then(
                  (m) => m.EmployeeListComponent
               ),
         },
         {
            path: 'employees/add',
            loadComponent: () =>
               import('./features/employee/employee-add/employee-add').then(
                  (m) => m.EmployeeAddComponent
               ),
         },
         {
            path: 'employees/:id',
            loadComponent: () =>
               import('./features/employee/employee-detail/employee-detail').then(
                  (m) => m.EmployeeDetailComponent
               ),
         },
      ],
   },
   {
      path: '**',
      redirectTo: 'login',
   },
];
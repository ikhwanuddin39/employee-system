import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private route = inject(Router);
  login(username: string, password: string): boolean {
    // Mock authentication logic
    if (username === 'admin' && password === 'password') {
      localStorage.setItem('isAuthenticated', 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('isAuthenticated');
    this.route.navigate(['/login']);
  }

  readonly isAuthenticated = signal<boolean>(
    localStorage.getItem('isAuthenticated') === 'true'
  );
}

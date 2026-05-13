import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth/auth.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private auth = inject(AuthService);
  private fb = inject(FormBuilder);
  private route = inject(Router);

  form = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  errorMessage = '';

  get username() {
    return this.form.get('username');
  }

  get password() {
    return this.form.get('password');
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Masukkan username dan kata sandi yang valid.';
      return;
    }

    console.log(this.form.value);


    const { username, password } = this.form.value;
    const ok = this.auth.login(username!, password!);
    if (!ok) {
      this.errorMessage = 'Username atau kata sandi salah.';
    } else {
      this.route.navigate(['/employees']);

    }
  }
}

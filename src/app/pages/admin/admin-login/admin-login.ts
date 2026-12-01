import { Component, inject } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router';

import { finalize } from 'rxjs';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.scss',
})
export class AdminLogin {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  currentYear = new Date().getFullYear();

  loginForm: FormGroup;

  submitted = false;
  showPassword = false;
  isLoading = false;
  loginError = '';

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.submitted = true;
    this.loginError = '';

    if (this.loginForm.invalid || this.isLoading) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const credentials = {
      email: this.loginForm.value.email.trim(),
      password: this.loginForm.value.password,
    };

    this.authService
      .login(credentials)
      .pipe(
        finalize(() => {
          this.isLoading = false;
        }),
      )
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.router.navigateByUrl('/admin/dashboard', {
              replaceUrl: true,
            });
          } else {
            this.loginError = 'Invalid email or password.';
          }
        },

        error: (error) => {
          if (error.status === 401) {
            this.loginError = 'Invalid email or password.';
          } else if (error.status === 403) {
            this.loginError = 'Your administrator account is disabled or unauthorized.';
          } else if (error.status === 0) {
            this.loginError = 'Unable to connect to the server. Please try again.';
          } else {
            this.loginError = error.error?.message || 'Something went wrong. Please try again.';
          }
        },
      });
  }
}

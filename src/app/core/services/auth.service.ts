import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../../environments/environment';

// Administrator information returned by backend.
export interface Admin {
  id: string;
  full_name: string;
  email: string;
  role: 'admin' | 'super_admin';
}

// Login API response.
export interface LoginResponse {
  success: boolean;
  message: string;
  admin: Admin;
  accessToken: string;
  tokenType: string;
  expiresIn: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private readonly apiUrl = `${environment.apiUrl}/admin`;

  private readonly tokenKey = 'admin_access_token';
  private readonly adminKey = 'admin_user';

  // Check whether code is running in the browser.
  // Important because this project uses SSR.
  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  // ADMIN LOGIN
  login(credentials: { email: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        if (this.isBrowser && response.success) {
          sessionStorage.setItem(this.tokenKey, response.accessToken);
          sessionStorage.setItem(this.adminKey, JSON.stringify(response.admin));
        }
      }),
    );
  }

  // GET ACCESS TOKEN
  getToken(): string | null {
    if (!this.isBrowser) {
      return null;
    }

    return sessionStorage.getItem(this.tokenKey);
  }

  // GET LOGGED-IN ADMIN
  getAdmin(): Admin | null {
    if (!this.isBrowser) {
      return null;
    }

    const adminData = sessionStorage.getItem(this.adminKey);

    if (!adminData) {
      return null;
    }

    try {
      return JSON.parse(adminData) as Admin;
    } catch {
      return null;
    }
  }

  // CHECK AUTHENTICATION
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // LOGOUT
  logout(): void {
    if (this.isBrowser) {
      sessionStorage.removeItem(this.tokenKey);
      sessionStorage.removeItem(this.adminKey);
    }
  }
}

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  // Get JWT token from sessionStorage.
  const token = authService.getToken();

  // Only attach the token to requests sent to our configured backend.
  const isBackendRequest = req.url.startsWith(`${environment.apiUrl}/`);

  // Do not modify requests without a token or requests to other servers.
  if (!token || !isBackendRequest) {
    return next(req);
  }

  // Clone request and attach Authorization header.
  const authenticatedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authenticatedRequest);
};

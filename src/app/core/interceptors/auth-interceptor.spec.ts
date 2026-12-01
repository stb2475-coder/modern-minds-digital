import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  const token = authService.getToken();

  // Only attach the token to our backend API requests.
  const isBackendRequest = req.url.startsWith('http://localhost:3000/api/');

  // Continue normally if no token exists
  // or the request is not going to our backend.
  if (!token || !isBackendRequest) {
    return next(req);
  }

  // Clone the original request and attach the JWT.
  const authenticatedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authenticatedRequest);
};

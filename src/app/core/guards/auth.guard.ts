import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // During SSR, sessionStorage is unavailable.
  // Let the browser perform the actual authentication check.
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  // Check authentication in the browser.
  const isAuthenticated = authService.isAuthenticated();

  if (isAuthenticated) {
    return true;
  }

  // Redirect unauthenticated users to admin login.
  return router.createUrlTree(['/admin/login'], {
    queryParams: {
      returnUrl: state.url,
    },
  });
};

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthFacade } from '../services/auth.facade';
import { UserRole } from '../models/auth-user.model';

export const roleGuard = (requiredRole: UserRole): CanActivateFn => {
  return () => {
    const authFacade = inject(AuthFacade);
    const router = inject(Router);

    return authFacade.hasRole(requiredRole)
      ? true
      : router.createUrlTree(['/forbidden']);
  };
};

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthFacade } from '../services/auth.facade';

export const authGuard: CanActivateFn = () => {
  const authFacade = inject(AuthFacade);
  const router = inject(Router);


  console.log(authFacade.isAuthenticated(), "isAuthenticated");
  return authFacade.isAuthenticated()
    ? true
    : router.createUrlTree(['/auth', 'login']);
};

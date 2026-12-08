import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthFacade } from '../services/auth.facade';

export const authGuard: CanActivateFn = () => {
  // Na serwerze nie ma localStorage, więc nie da się sprawdzić sesji.
  // Nie blokujemy nawigacji - guard wykona się ponownie w przeglądarce.
  if (!isPlatformBrowser(inject(PLATFORM_ID))) {
    return true;
  }

  const authFacade = inject(AuthFacade);
  const router = inject(Router);

  return authFacade.isAuthenticated()
    ? true
    : router.createUrlTree(['/auth', 'login']);
};

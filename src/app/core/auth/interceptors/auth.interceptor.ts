import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, Observable, shareReplay, switchMap, throwError } from 'rxjs';

import { AuthFacade } from '../services/auth.facade';
import { RefreshResponseDto } from '../models/auth-response.dto';

let refresh$: Observable<RefreshResponseDto> | null = null;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authFacade = inject(AuthFacade);
  const token = authFacade.accessToken();
  const router = inject(Router);

  if (!token) {
    return next(req);
  }

  // login i refresh nie mogą wpaść w pętlę refreshowania
  if (req.url.includes('/api/auth/')) {
    return next(req);
  }

  // return next(
  //   req.clone({
  //     setHeaders: {
  //       Authorization: `Bearer ${token}`
  //     }
  //   })
  // );
  const withToken = (r: HttpRequest<unknown>) => {
    const token = authFacade.accessToken();
    return token ? r.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : r;
  };

  return next(withToken(req)).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse) || error.status !== 401) {
        return throwError(() => error);
      }

      refresh$ ??= authFacade.refreshToken().pipe(
        catchError((err) => {
          router.navigate(['/login']);
          return throwError(() => err);
        }),
        finalize(() => (refresh$ = null)),
        shareReplay(1),
      );

      return refresh$.pipe(switchMap(() => next(withToken(req))));
    }),
  );
};

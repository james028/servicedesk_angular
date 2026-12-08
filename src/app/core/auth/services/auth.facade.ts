import { inject, Injectable } from '@angular/core';
import { catchError, of, tap, throwError } from 'rxjs'

import { AuthApiService } from './auth-api.service';
import { AuthStore } from './auth.store';
import { LoginRequestDto } from '../models/auth-response.dto';
import { UserRole } from '../models/auth-user.model';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private api = inject(AuthApiService);
  private store = inject(AuthStore);

  user = this.store.user;
  status = this.store.status;
  isAuthenticated = this.store.isAuthenticated;
  permissions = this.store.permissions;
  accessToken = this.store.accessToken;

  login(payload: LoginRequestDto) {
    // patchState(this.store, {
    //   status: 'authenticating',
    // });
    this.store.startAuthenticating()
    //this.store.status.set('authenticating');

    return this.api.login(payload).pipe(
      tap(response =>
        this.store.setSession(
          response.user,
          response.accessToken,
          response.refreshToken
        )
      ),
      catchError(error => {
        this.store.clearSession();

        return throwError(() => error);
      })
    );
  }

  logout() {
    return this.api.logout().pipe(
      // nawet jeśli backend padnie, sesja lokalna ma zniknąć
      catchError(() => of(void 0)),
      tap(() => this.store.clearSession())
    );
  }

  hasPermission(permission: string): boolean {
    return this.store.hasPermission(permission);
  }

  hasRole(role: UserRole): boolean {
    return this.store.hasRole(role);
  }

  refreshToken() {
    const refreshToken = this.store.refreshToken();

    if (!refreshToken) {
      this.store.clearSession();
      return throwError(() => new Error('Brak refresh tokena'));
    }


    return this.api.refresh(refreshToken).pipe(
      tap(res => this.store.setTokens(res.accessToken, res.refreshToken)),
      catchError(error => {
        this.store.clearSession();
        return throwError(() => error);
      })
    )

  }
}

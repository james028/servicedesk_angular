import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

import { AuthState } from '../models/auth-state.model';
import { AuthUser, UserRole } from '../models/auth-user.model';
import { TokenStorageService } from './token-storage.service';

const emptyState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  status: 'idle'
};

export const AuthStore = signalStore(
  { providedIn: 'root' },

  // stan startowy odczytany z localStorage (na SSR dostaniemy same null-e)
  withState((): AuthState => {
    const storage = inject(TokenStorageService);
    const { user, accessToken, refreshToken } = storage.read();

    return {
      user,
      accessToken,
      refreshToken,
      status: user && accessToken ? 'authenticated' : 'idle'
    };
  }),

  withComputed(({ user, accessToken }) => ({
    isAuthenticated: computed(() => !!user() && !!accessToken()),
    permissions: computed(() => user()?.permissions ?? []),
    role: computed(() => user()?.role ?? null)
  })),

  withMethods(store => {
    const storage = inject(TokenStorageService);

    return {
      startAuthenticating() {
        patchState(store, { status: 'authenticating' });
      },

      setSession(user: AuthUser, accessToken: string, refreshToken: string) {
        storage.saveSession(accessToken, refreshToken, user);
        patchState(store, { user, accessToken, refreshToken, status: 'authenticated' });
      },

      clearSession() {
        storage.clear();
        patchState(store, emptyState);
      },

      hasPermission(permission: string): boolean {
        return store.permissions().includes(permission);
      },

      hasRole(role: UserRole): boolean {
        return store.role() === role;
      },

      setTokens(accessToken: string, refreshToken: string) {
        storage.saveTokens(accessToken, refreshToken);
        patchState(store, { accessToken, refreshToken });
      }
    };
  })
);

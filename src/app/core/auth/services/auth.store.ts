import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

import { AuthState } from '../models/auth-state.model';
import { AuthUser, UserRole } from '../models/auth-user.model';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  status: 'idle'
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed(({ user, accessToken }) => ({
    isAuthenticated: computed(() => !!user() && !!accessToken()),
    permissions: computed(() => user()?.permissions ?? []),
    role: computed(() => user()?.role ?? null)
  })),

  withMethods(store => ({
    startAuthenticating() {
      patchState(store, { status: 'authenticating' });
    },

    setSession(user: AuthUser, accessToken: string, refreshToken: string) {
      patchState(store, { user, accessToken, refreshToken, status: 'authenticated' });
    },

    // clearSession() {
    //   store.user.set(null);
    //   store.accessToken.set(null);
    //   store.refreshToken.set(null);
    //   store.status.set('idle');
    // },
    clearSession() {
      patchState(store, {
        user: null,
        accessToken: null,
        refreshToken: null,
        status: 'idle',
      });
    },

    hasPermission(permission: string): boolean {
      return store.permissions().includes(permission);
    },

    hasRole(role: UserRole): boolean {
      return store.role() === role;
    },

    setTokens(accessToken: string, refreshToken: string) {
      patchState(store, { accessToken, refreshToken });
    },
  }))
);

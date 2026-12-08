import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

import { AuthUser } from '../models/auth-user.model';

const ACCESS_TOKEN_KEY = 'sd.accessToken';
const REFRESH_TOKEN_KEY = 'sd.refreshToken';
const USER_KEY = 'sd.user';

export interface StoredSession {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
}

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  // SSR / prerender: na serwerze nie ma localStorage
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  read(): StoredSession {
    if (!this.isBrowser) {
      return { accessToken: null, refreshToken: null, user: null };
    }

    return {
      accessToken: localStorage.getItem(ACCESS_TOKEN_KEY),
      refreshToken: localStorage.getItem(REFRESH_TOKEN_KEY),
      user: this.readJson<AuthUser>(USER_KEY),
    };
  }

  saveSession(accessToken: string, refreshToken: string, user: AuthUser): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  saveTokens(accessToken: string, refreshToken: string): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }

  clear(): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  private readJson<T>(key: string): T | null {
    const raw = localStorage.getItem(key);

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as T;
    } catch {
      // np. ręcznie zepsuty wpis w devtoolsach
      localStorage.removeItem(key);
      return null;
    }
  }
}

import { AuthUser } from './auth-user.model';

export type AuthStatus = 'idle' | 'authenticating' | 'authenticated';

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  status: AuthStatus;
}

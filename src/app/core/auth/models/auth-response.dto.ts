import { AuthUser } from './auth-user.model';

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}


export interface RefreshResponseDto {
  accessToken: string;
  refreshToken: string;
}

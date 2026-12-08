import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { AuthResponseDto, LoginRequestDto, RefreshResponseDto } from '../models/auth-response.dto';
import { AuthUser } from '../models/auth-user.model';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private http = inject(HttpClient);

  login(payload: LoginRequestDto): Observable<AuthResponseDto> {
    return this.http.post<AuthResponseDto>('/api/auth/login', payload);
  }

  me(): Observable<AuthUser> {
    return this.http.get<AuthUser>('/api/me');
  }

  logout(): Observable<void> {
    return this.http.post<void>('/api/auth/logout', {});
  }

  refresh(refreshToken: string): Observable<RefreshResponseDto> {
    return this.http.post<RefreshResponseDto>('/api/auth/refreshToken', { refreshToken });
  }
}

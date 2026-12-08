export type UserRole = 'EMPLOYEE' | 'AGENT' | 'ADMIN';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  permissions: string[];
}

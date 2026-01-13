export enum UserRole {
  SuperAdmin = 'SuperAdmin',
  Manager = 'Manager',
  Client = 'Client',
  Employee = 'Employee'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
}

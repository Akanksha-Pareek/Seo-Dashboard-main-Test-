import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
    canActivate: [authGuard]
  },
  {
    path: 'projects',
    loadComponent: () => import('./admin/projects/projects.component').then(m => m.ProjectsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'activity',
    loadComponent: () => import('./activity/activity.component').then(m => m.ActivityComponent),
    canActivate: [authGuard]
  },
  {
    path: 'team',
    loadComponent: () => import('./admin/team/team.component').then(m => m.TeamComponent),
    canActivate: [authGuard],
    data: { roles: [UserRole.SuperAdmin, UserRole.Manager] }
  },
  {
    path: 'performance',
    loadComponent: () => import('./admin/performance/performance.component').then(m => m.PerformanceComponent),
    canActivate: [authGuard],
    data: { roles: [UserRole.SuperAdmin, UserRole.Manager] }
  },
  {
    path: 'employee',
    loadComponent: () => import('./employee/employee.component').then(m => m.EmployeeComponent),
    canActivate: [authGuard],
    data: { roles: [UserRole.Employee] }
  },
  {
    path: 'employee/performance',
    loadComponent: () => import('./employee/employee-performance/employee-performance.component').then(m => m.EmployeePerformanceComponent),
    canActivate: [authGuard],
    data: { roles: [UserRole.Employee] }
  }
];

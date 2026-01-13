import { inject } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './auth.service';
import { UserRole } from '../models/user.model';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const router = inject(Router);
    const authService = inject(AuthService);

    if (!authService.isAuthenticated()) {
        return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
    }

    const expectedRoles = route.data['roles'] as UserRole[];
    if (expectedRoles && expectedRoles.length > 0) {
        if (authService.hasRole(expectedRoles)) {
            return true;
        } else {
            // Role not authorized, redirect to home or unauthorized page
            // For now redirecting to home which might be safe, or stay put?
            // Better to check where they CAN go.
            // If super admin, they can go anywhere.
            // If client, maybe they are trying to access admin page.

            return router.createUrlTree(['/home']);
        }
    }

    return true;
};

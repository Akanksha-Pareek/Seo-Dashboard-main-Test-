import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User, UserRole } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    private readonly MOCK_USERS: User[] = [
        {
            id: '1',
            email: 'admin@test.com',
            name: 'Super Admin',
            role: UserRole.SuperAdmin,
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
        },
        {
            id: '2',
            email: 'manager@test.com',
            name: 'Manager User',
            role: UserRole.Manager,
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager'
        },
        {
            id: '3',
            email: 'client@test.com',
            name: 'Client User',
            role: UserRole.Client,
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=client'
        },
        {
            id: '4',
            email: 'employee@test.com',
            name: 'Employee User',
            role: UserRole.Employee,
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=employee'
        }
    ];

    constructor(private router: Router) {
        this.loadUserFromStorage();
    }

    private loadUserFromStorage(): void {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            try {
                this.currentUserSubject.next(JSON.parse(storedUser));
            } catch (e) {
                console.error('Error parsing stored user', e);
                localStorage.removeItem('currentUser');
            }
        }
    }

    login(email: string, password: string): Observable<User | null> {
        // Mock login - strictly for demonstration
        // Password check is ignored for simplicity as per plan
        const user = this.MOCK_USERS.find(u => u.email === email);

        return of(user || null).pipe(
            delay(500), // Simulate network delay
            tap(u => {
                if (u) {
                    this.currentUserSubject.next(u);
                    localStorage.setItem('currentUser', JSON.stringify(u));
                }
            })
        );
    }

    logout(): void {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
        this.router.navigate(['/login']);
    }

    isAuthenticated(): boolean {
        return !!this.currentUserSubject.value;
    }

    getUserRole(): UserRole | null {
        return this.currentUserSubject.value?.role || null;
    }

    hasRole(allowedRoles: UserRole[]): boolean {
        const currentRole = this.getUserRole();
        return currentRole ? allowedRoles.includes(currentRole) : false;
    }
}

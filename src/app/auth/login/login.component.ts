import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TuiButton, TuiError, TuiIcon, TuiLabel, TuiLink, TuiNotification, TuiTextfield } from '@taiga-ui/core';
import { TuiFieldErrorPipe } from '@taiga-ui/kit';
import { AuthService } from '../../core/auth/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        TuiButton,
        TuiError,
        TuiIcon,
        TuiLabel,
        TuiLink,
        TuiNotification,
        TuiTextfield,
        TuiFieldErrorPipe
    ],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    private authService = inject(AuthService);
    private router = inject(Router);

    passwordVisible = false;

    loginForm = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required])
    });

    loading = false;
    error: string | null = null;

    togglePasswordVisibility(): void {
        this.passwordVisible = !this.passwordVisible;
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            this.loading = true;
            this.error = null;

            const { email, password } = this.loginForm.value;

            this.authService.login(email!, password!).subscribe({
                next: (user) => {
                    this.loading = false;
                    if (user) {
                        this.router.navigate(['/home']);
                    } else {
                        this.error = 'Invalid credentials';
                    }
                },
                error: (err) => {
                    this.loading = false;
                    this.error = 'Login failed. Please try again.';
                    console.error(err);
                }
            });
        } else {
            this.loginForm.markAllAsTouched();
        }
    }
}

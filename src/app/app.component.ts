import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { TuiRoot } from '@taiga-ui/core';
import { LayoutComponent } from './shared/layout/layout';
import { AuthService } from './core/auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TuiRoot, LayoutComponent, AsyncPipe, NgIf],
  template: `
    <tui-root>
      <ng-container *ngIf="authService.currentUser$ | async; else publicLayout">
        <app-layout>
          <router-outlet></router-outlet>
        </app-layout>
      </ng-container>
      <ng-template #publicLayout>
        <router-outlet></router-outlet>
      </ng-template>
    </tui-root>
  `
})
export class AppComponent {
  protected authService = inject(AuthService);
}

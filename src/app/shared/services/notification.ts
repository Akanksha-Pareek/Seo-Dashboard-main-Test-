import { Injectable } from '@angular/core';
import { TuiAlertService } from '@taiga-ui/core';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  constructor(private alertService: TuiAlertService) {}

  success(message: string): void {
    this.alertService
      .open(message, {
        appearance: 'success',
      })
      .subscribe();
  }

  error(message: string): void {
    this.alertService
      .open(message, {
        appearance: 'error',
      })
      .subscribe();
  }
}

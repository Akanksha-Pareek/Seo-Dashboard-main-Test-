import { Component, inject, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TuiButton, TuiDialogContext, TuiDialogService, TuiError, TuiIcon, TuiLabel, TuiTextfield, TuiTitle } from '@taiga-ui/core';
import { TuiBadge, TuiFieldErrorPipe, TuiTextarea } from '@taiga-ui/kit';
import { TuiInputModule } from '@taiga-ui/legacy';
import { TuiHeader } from '@taiga-ui/layout';
import { Task, TaskService } from '../core/services/task.service';
import { AuthService } from '../core/auth/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TuiButton,
    TuiIcon,
    TuiBadge,
    TuiTextarea,
    TuiInputModule, // For tui-input wrapper
    TuiTextfield,
    TuiLabel,
    TuiError,
    TuiFieldErrorPipe,
    TuiHeader,
    TuiTitle
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  private readonly taskService = inject(TaskService);
  private readonly authService = inject(AuthService); // Could filter by user here
  private readonly dialogService = inject(TuiDialogService);

  tasks$: Observable<Task[]> = this.taskService.tasks$;

  submitForm = new FormGroup({
    note: new FormControl('', [Validators.required, Validators.minLength(10)]),
    link: new FormControl('')
  });

  private currentTaskId: string | null = null;

  getStatusColor(status: string): string {
    switch (status) {
      case 'PENDING': return 'warning';
      case 'IN_PROGRESS': return 'info';
      case 'COMPLETED': return 'positive';
      default: return 'secondary';
    }
  }

  getPriorityStatus(priority?: string): string {
    switch (priority?.toLowerCase()) {
      case 'urgent': return 'negative';
      case 'high': return 'warning';
      case 'normal': return 'info';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  }

  openSubmitDialog(task: Task, content: TemplateRef<TuiDialogContext<void>>): void {
    this.currentTaskId = task.id;
    this.submitForm.reset();

    this.dialogService.open(content, { size: 'm' })
      .subscribe();
  }

  submitTask(observer: any): void {
    if (this.submitForm.valid && this.currentTaskId) {
      const { note, link } = this.submitForm.value;
      this.taskService.submitTask(this.currentTaskId, {
        note: note!,
        link: link || undefined
      });
      observer.complete();
    } else {
      this.submitForm.markAllAsTouched();
    }
  }
}


import {
  ChangeDetectionStrategy,
  Component,
  signal,
  ChangeDetectorRef,
  inject,
} from '@angular/core';
import {
  CommonModule,
  NgIf,
} from '@angular/common';
import {
  TuiButton,
  TuiTitle,
  TuiIcon,
  TuiNotification,
  TuiPopup,
  TuiDialogService,
} from '@taiga-ui/core';
import {
  TuiDrawer,
} from '@taiga-ui/kit';
import {
  TuiHeader,
} from '@taiga-ui/layout';
import { PolymorpheusComponent } from '@taiga-ui/polymorpheus';
import { CustomDatePipe } from '../custom-date.pipe';
import { InputHeading } from '../input-heading/input-heading.component';
import { ReviewDialogComponent, ReviewData } from '../review-dialog/review-dialog.component';
import { NotificationService } from '../../services/notification';



export interface TaskDetails {
  id?: number;
  taskName?: string;
  description?: string;
  submittedDate?: Date;
  username?: string;
  taskType?: string;
  suggestions?: string;
  referenceUrl?: string;
  date?: Date;
  assignName?: string;
  status?: string;
}

@Component({
  standalone: true,
  selector: 'app-task-details-drawer',
  templateUrl: './task-details-drawer.component.html',
  styleUrls: ['./task-details-drawer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    NgIf,
    TuiButton,
    TuiDrawer,
    TuiHeader,
    TuiTitle,
    TuiIcon,
    TuiNotification,
    TuiPopup,
    CustomDatePipe,
    InputHeading,
  ],
})
export class TaskDetailsDrawerComponent {
  private readonly dialogService = inject(TuiDialogService);
  private notification = inject(NotificationService);

  
  protected readonly open = signal(false);
  protected readonly taskData = signal<TaskDetails | null>(null);

  constructor(private readonly cdr: ChangeDetectorRef) {}

  // Method to open drawer with task data
  public openDrawer(task: TaskDetails): void {
    this.taskData.set(task);
    this.open.set(true);
    this.cdr.detectChanges();
  }

  // Method to close drawer
  protected closeDrawer(): void {
    this.open.set(false);
    this.cdr.detectChanges();
  }

  protected getTaskTypeDisplay(): string {
    const type = this.taskData()?.taskType || '';
    if (type === 'on page') return 'On Page';
    if (type === 'off page') return 'Off Page';
    if (type === 'website') return 'Website';
    return type || '';
  }

  protected getSubmittedDate(): Date | null {
    const task = this.taskData();
    if (!task) return null;
    return task.submittedDate || task.date || null;
  }

  protected getTaskDetailsHeading(): string {
    const type = this.taskData()?.taskType || '';
    if (type === 'on page') return 'On Page Task Details';
    if (type === 'off page') return 'Off Page Task Details';
    if (type === 'website') return 'Website Task Details';
    return 'Task Details';
  }

  protected getTaskDescriptionHeading(): string {
    const type = this.taskData()?.taskType || '';
    if (type === 'on page') return 'On Page Task Description';
    if (type === 'off page') return 'Off Page Task Description';
    if (type === 'website') return 'Website Task Description';
    return 'Task Description';
  }

  protected getDefaultDescription(): string {
    const type = this.taskData()?.taskType || '';
    if (type === 'on page') {
      return 'This task involves on-page SEO optimization including meta tags, content optimization, header tags, and internal linking strategies.';
    }
    if (type === 'off page') {
      return 'This task involves off-page SEO activities such as backlink acquisition, social media promotion, guest posting, and directory submissions.';
    }
    if (type === 'website') {
      return 'This task involves website technical improvements including speed optimization, mobile responsiveness, SSL configuration, and site structure updates.';
    }
    return 'No description available';
  }

  protected getHeaderTitle(): string {
    const type = this.taskData()?.taskType || '';
    if (type === 'on page') return 'On Page Task Details';
    if (type === 'off page') return 'Off Page Task Details';
    if (type === 'website') return 'Website Task Details';
    return 'Task Details';
  }

  protected getHeaderSubtitle(): string {
    const type = this.taskData()?.taskType || '';
    if (type === 'on page') return 'View the details of the on-page task.';
    if (type === 'off page') return 'View the details of the off-page task.';
    if (type === 'website') return 'View the details of the website task.';
    return 'View the details of the task.';
  }
  protected openReviewDialog(): void {
  this.dialogService
    .open(new PolymorpheusComponent(ReviewDialogComponent), {
      size: 'm',
      data: {},
    })
    .subscribe({
      next: (result: unknown) => {
        if (result) {
          console.log('Review submitted:', result);

          this.notification.success('Task submitted successfully');

        }
      },
    });
}

formatUrl(url?: string): string {
  if (!url) {
    return '';
  }

  return url.startsWith('http') ? url : `https://${url}`;
}}
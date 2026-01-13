import {
  ChangeDetectionStrategy,
  Component,
  signal,
  ChangeDetectorRef,
} from '@angular/core';
import {
  CommonModule,
  NgIf,
} from '@angular/common';
import {
  TuiButton,
  TuiTitle,
  TuiLink,
  TuiPopup,
} from '@taiga-ui/core';
import {
  TuiDrawer,
  TuiBadge,
  TuiStatus,
} from '@taiga-ui/kit';
import {
  TuiHeader,
} from '@taiga-ui/layout';
import { CustomDatePipe } from '../../shared/common/custom-date.pipe';
import { InputHeading } from '../../shared/common/input-heading/input-heading.component';
import { EmployeeTask } from '../employee.component';

@Component({
  standalone: true,
  selector: 'app-task-view-drawer',
  templateUrl: './task-view-drawer.component.html',
  styleUrls: ['./task-view-drawer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    NgIf,
    TuiButton,
    TuiDrawer,
    TuiHeader,
    TuiTitle,
    TuiLink,
    TuiBadge,
    TuiStatus,
    TuiPopup,
    CustomDatePipe,
    InputHeading,
  ],
})
export class TaskViewDrawerComponent {
  protected readonly open = signal(false);
  protected readonly taskData = signal<EmployeeTask | null>(null);

  constructor(private readonly cdr: ChangeDetectorRef) {}

  // Method to open drawer with task data
  public openDrawer(task: EmployeeTask): void {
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
    if (!type || type === 'general') return 'General Task';
    
    const typeMap: Record<string, string> = {
      'url_submission': 'URL Submission',
      'image_submission': 'Image Submission',
      'document_submission': 'Document Submission',
      'text_submission': 'Text Submission',
      'video_submission': 'Video Submission',
      'social_media_submission': 'Social Media Submission',
      'blog_submission': 'Blog Submission',
    };
    
    return typeMap[type] || type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  protected getStatusAppearance(status: string): 'positive' | 'negative' | 'warning' | 'info' | 'neutral' {
    const statusLower = (status || '').toLowerCase();
    if (statusLower.includes('completed')) {
      return 'positive';
    }
    if (statusLower.includes('pending')) {
      return 'warning';
    }
    if (statusLower.includes('in_progress') || statusLower.includes('in progress')) {
      return 'info';
    }
    return 'neutral';
  }

  protected getPriorityAppearance(priority: string): 'positive' | 'negative' | 'warning' | 'info' | 'neutral' {
    const priorityLower = (priority || '').toLowerCase();
    if (priorityLower.includes('high')) {
      return 'negative';
    }
    if (priorityLower.includes('low')) {
      return 'info';
    }
    return 'warning';
  }

  protected getSubmissionUrl(): string | null {
    const task = this.taskData();
    if (!task?.submission) return null;
    
    return task.submission.url || 
           task.submission.imageUrl || 
           task.submission.documentUrl || 
           task.submission.videoUrl || 
           task.submission.socialMediaUrl || 
           task.submission.blogUrl || 
           task.submission.link || 
           null;
  }

  protected getSubmissionType(): string | null {
    const task = this.taskData();
    if (!task?.submission) return null;
    
    if (task.submission.url) return 'URL';
    if (task.submission.imageUrl) return 'Image URL';
    if (task.submission.documentUrl) return 'Document URL';
    if (task.submission.videoUrl) return 'Video URL';
    if (task.submission.socialMediaUrl) return 'Social Media URL';
    if (task.submission.blogUrl) return 'Blog URL';
    if (task.submission.link) return 'Work Link';
    
    return null;
  }
}


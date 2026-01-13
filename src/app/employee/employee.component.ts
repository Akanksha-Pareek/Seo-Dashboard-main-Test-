import { NotificationService } from './../shared/services/notification';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiButton, TuiIcon, TuiTitle, TuiDialogService } from '@taiga-ui/core';
import { TUI_CONFIRM, type TuiConfirmData } from '@taiga-ui/kit';
import { TuiTabs, TuiBadge, TuiStatus } from '@taiga-ui/kit';
import { TuiCardLarge } from '@taiga-ui/layout';
import { TableDataComponent, TableColumn, TableAction } from '../shared/common/table-data/table-data.component';
import { HeadComponent } from '../shared/common/head/head.component';
import { TaskService, Task } from '../core/services/task.service';
import { AuthService } from '../core/auth/auth.service';
import { PolymorpheusComponent } from '@taiga-ui/polymorpheus';
import { TaskSubmissionDialogComponent, TaskSubmissionData } from './task-submission-dialog/task-submission-dialog.component';
import { TaskViewDrawerComponent } from './task-view-drawer/task-view-drawer.component';
import { Observable, map, take } from 'rxjs';

export interface EmployeeTask {
  id: string;
  taskName: string;
  description: string;
  projectName: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  priority: string;
  dueDate: Date;
  assignedDate: Date;
  completedDate?: Date;
  taskType?: 'url_submission' | 'image_submission' | 'document_submission' | 'text_submission' | 'video_submission' | 'social_media_submission' | 'blog_submission' | 'general';
  submission?: {
    date: Date;
    note: string;
    url?: string;
    imageUrl?: string;
    documentUrl?: string;
    videoUrl?: string;
    socialMediaUrl?: string;
    blogUrl?: string;
    link?: string;
  };
}

export interface EmployeePerformance {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  inProgressTasks: number;
  completionRate: number;
  averageCompletionTime: string; // in hours
  tasksThisWeek: number;
  tasksThisMonth: number;
  onTimeCompletionRate: number;
  recentTasks: EmployeeTask[];
}

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    CommonModule,
    TuiButton,
    TuiIcon,
    TuiTitle,
    TuiTabs,
    TuiBadge,
    TuiStatus,
    TuiCardLarge,
    TableDataComponent,
    HeadComponent,
    TaskViewDrawerComponent
  ],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {
  @ViewChild(TaskViewDrawerComponent) taskViewDrawer!: TaskViewDrawerComponent;

  private taskService = inject(TaskService);
  private authService = inject(AuthService);
  private dialogService = inject(TuiDialogService);
  private readonly dialogs = inject(TuiDialogService);
  private notification = inject(NotificationService)

  activeTabIndex = 0;
  readonly tabs = ['My Tasks'];

  myTasks: EmployeeTask[] = [];
  filteredTasks: EmployeeTask[] = [];
  taskFilter: 'all' | 'pending' | 'in_progress' | 'completed' = 'all';

  // Filter options for table
  statusOptions: readonly string[] = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];
  planTypeOptions: readonly string[] = ['High Priority', 'Normal Priority', 'Low Priority'];

  // Task Columns
  taskColumns: TableColumn[] = [
    {
      key: 'taskName',
      label: 'Task Name',
      sortable: true,
      type: 'text',
      width: '250px'
    },
    {
      key: 'projectName',
      label: 'Project',
      sortable: true,
      type: 'text',
      width: '150px'
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      type: 'status',
      width: '120px'
    },
    {
      key: 'priority',
      label: 'Priority',
      sortable: true,
      type: 'chip',
      width: '100px'
    },
    {
      key: 'dueDate',
      label: 'Due Date',
      sortable: true,
      type: 'date',
      width: '150px'
    },
    {
      key: 'assignedDate',
      label: 'Assigned Date',
      sortable: true,
      type: 'date',
      width: '150px'
    }
  ];

  taskActions: TableAction[] = [
    {
      label: 'Submit Task',
      icon: '@tui.check',
      action: (task: EmployeeTask) => this.submitTask(task),
      appearance: 'primary'
    },
    {
      label: 'View Details',
      icon: '@tui.eye',
      action: (task: EmployeeTask) => this.viewTaskDetails(task),
      appearance: 'secondary'
    }
  ];

  contextMenuActions: TableAction[] = [
    {
      label: 'Submit Task',
      icon: '@tui.check',
      action: (task: EmployeeTask) => this.submitTask(task),
      appearance: 'primary'
    },
    {
      label: 'View Details',
      action: (task: EmployeeTask) => this.viewTaskDetails(task),
      appearance: 'secondary'
    }
  ];

  // Performance data
  performance: EmployeePerformance = {
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completionRate: 0,
    averageCompletionTime: '0',
    tasksThisWeek: 0,
    tasksThisMonth: 0,
    onTimeCompletionRate: 0,
    recentTasks: []
  };

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.loadMyTasks(user.email);
      }
    });
  }

  loadMyTasks(email: string): void {
    this.taskService.getTasksForUser(email).subscribe(tasks => {
      this.myTasks = tasks.map(task => ({
        id: task.id,
        taskName: task.taskName || 'Untitled Task',
        description: task.description || '',
        projectName: task.project || 'No Project',
        status: task.status,
        priority: task.priority || 'Normal',
        dueDate: task.dueDate || new Date(),
        assignedDate: task.createdAt,
        completedDate: task.submission?.date,
        taskType: task.taskType || 'general',
        submission: task.submission
      }));
      this.applyFilter();
      this.calculatePerformance();
    });
  }

  applyFilter(): void {
    if (this.taskFilter === 'all') {
      this.filteredTasks = [...this.myTasks];
    } else {
      this.filteredTasks = this.myTasks.filter(task => {
        if (this.taskFilter === 'pending') return task.status === 'PENDING';
        if (this.taskFilter === 'in_progress') return task.status === 'IN_PROGRESS';
        if (this.taskFilter === 'completed') return task.status === 'COMPLETED';
        return true;
      });
    }
  }

  onFilterChange(filter: 'all' | 'pending' | 'in_progress' | 'completed'): void {
    this.taskFilter = filter;
    this.applyFilter();
  }

  submitTask(task: EmployeeTask): void {
    if (task.status === 'COMPLETED') {
      this.notification.error('This task has already been submitted');
      return;
    }

    this.dialogService
      .open<TaskSubmissionData>(
        new PolymorpheusComponent(TaskSubmissionDialogComponent),
        { size: 'm', data: { task } }
      )
      .subscribe((result) => {
        if (!result) return;

        // 🔹 Call service (VOID method – no subscribe)
        this.taskService.submitTask(task.id, {
          note: result.note,
          url: result.url,
          imageUrl: result.imageUrl,
          documentUrl: result.documentUrl,
          videoUrl: result.videoUrl,
          socialMediaUrl: result.socialMediaUrl,
          blogUrl: result.blogUrl,
          link: result.link,
        });

        //Success notification
        this.notification.success('Task submitted successfully');

        //Local UI update (important)
        task.status = 'COMPLETED';
        task.completedDate = new Date();
        task.submission = {
          date: new Date(),
          note: result.note,
          url: result.url,
          imageUrl: result.imageUrl,
          documentUrl: result.documentUrl,
          videoUrl: result.videoUrl,
          socialMediaUrl: result.socialMediaUrl,
          blogUrl: result.blogUrl,
          link: result.link,
        };

        //Refresh UI data
        this.applyFilter();
        this.calculatePerformance();
      });
  }

  viewTaskDetails(task: EmployeeTask): void {
    if (this.taskViewDrawer) {
      this.taskViewDrawer.openDrawer(task);
    }
  }

  calculatePerformance(): void {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    this.performance.totalTasks = this.myTasks.length;
    this.performance.completedTasks = this.myTasks.filter(t => t.status === 'COMPLETED').length;
    this.performance.pendingTasks = this.myTasks.filter(t => t.status === 'PENDING').length;
    this.performance.inProgressTasks = this.myTasks.filter(t => t.status === 'IN_PROGRESS').length;

    this.performance.completionRate = this.performance.totalTasks > 0
      ? Math.round((this.performance.completedTasks / this.performance.totalTasks) * 100)
      : 0;

    // Calculate tasks this week
    this.performance.tasksThisWeek = this.myTasks.filter(t => {
      const assignedDate = new Date(t.assignedDate);
      return assignedDate >= weekAgo;
    }).length;

    // Calculate tasks this month
    this.performance.tasksThisMonth = this.myTasks.filter(t => {
      const assignedDate = new Date(t.assignedDate);
      return assignedDate >= monthAgo;
    }).length;

    // Calculate average completion time
    const completedTasks = this.myTasks.filter(t => t.status === 'COMPLETED' && t.completedDate);
    if (completedTasks.length > 0) {
      const totalHours = completedTasks.reduce((sum, task) => {
        const assigned = new Date(task.assignedDate).getTime();
        const completed = new Date(task.completedDate!).getTime();
        const hours = (completed - assigned) / (1000 * 60 * 60);
        return sum + hours;
      }, 0);
      this.performance.averageCompletionTime = (totalHours / completedTasks.length).toFixed(1);
    }

    // Calculate on-time completion rate
    const tasksWithDueDate = this.myTasks.filter(t => t.dueDate && t.status === 'COMPLETED' && t.completedDate);
    if (tasksWithDueDate.length > 0) {
      const onTimeTasks = tasksWithDueDate.filter(t => {
        const completed = new Date(t.completedDate!);
        const due = new Date(t.dueDate);
        return completed <= due;
      }).length;
      this.performance.onTimeCompletionRate = Math.round((onTimeTasks / tasksWithDueDate.length) * 100);
    }

    // Get recent tasks (last 5 completed)
    this.performance.recentTasks = this.myTasks
      .filter(t => t.status === 'COMPLETED' && t.completedDate)
      .sort((a, b) => new Date(b.completedDate!).getTime() - new Date(a.completedDate!).getTime())
      .slice(0, 5);
  }

  getLastUpdatedTime(): string {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${ampm}`;
  }

  getStatusAppearance(status: string): 'positive' | 'negative' | 'warning' | 'info' | 'neutral' {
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

  onRowClick(task: EmployeeTask): void {
    this.viewTaskDetails(task);
  }
}

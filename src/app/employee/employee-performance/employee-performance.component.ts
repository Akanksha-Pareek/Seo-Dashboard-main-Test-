import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiButton, TuiIcon, TuiTitle } from '@taiga-ui/core';
import { TuiBadge, TuiStatus } from '@taiga-ui/kit';
import { TuiCardLarge } from '@taiga-ui/layout';
import { HeadComponent } from '../../shared/common/head/head.component';
import { TaskService } from '../../core/services/task.service';
import { AuthService } from '../../core/auth/auth.service';
import { take } from 'rxjs';
import { EmployeeTask } from '../employee.component';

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
  selector: 'app-employee-performance',
  standalone: true,
  imports: [
    CommonModule,
    TuiButton,
    TuiIcon,
    TuiTitle,
    TuiBadge,
    TuiStatus,
    TuiCardLarge,
    HeadComponent
  ],
  templateUrl: './employee-performance.component.html',
  styleUrls: ['./employee-performance.component.scss']
})
export class EmployeePerformanceComponent implements OnInit {
  private taskService = inject(TaskService);
  private authService = inject(AuthService);

  myTasks: EmployeeTask[] = [];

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
    this.authService.currentUser$.pipe(take(1)).subscribe(user => {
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
        submission: task.submission
      }));
      this.calculatePerformance();
    });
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
}


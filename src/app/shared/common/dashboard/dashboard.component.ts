import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiIcon, TuiButton } from '@taiga-ui/core';
import { TuiBadge } from '@taiga-ui/kit';
import { TuiCardLarge } from '@taiga-ui/layout';
import { TuiTitle } from '@taiga-ui/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TuiIcon, TuiButton, TuiBadge, TuiCardLarge, TuiTitle],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  stats = [
    { label: 'Total Projects', value: 24, icon: '@tui.folder', color: 'primary' },
    { label: 'Active Tasks', value: 18, icon: '@tui.check-circle', color: 'success' },
    { label: 'Team Members', value: 12, icon: '@tui.users', color: 'info' },
    { label: 'Completed', value: 156, icon: '@tui.check', color: 'success' }
  ];

  recentActivities = [
    { id: 1, title: 'Project Alpha completed', time: '2 hours ago', type: 'project' },
    { id: 2, title: 'New task assigned', time: '5 hours ago', type: 'task' },
    { id: 3, title: 'Team meeting scheduled', time: '1 day ago', type: 'meeting' },
    { id: 4, title: 'Report generated', time: '2 days ago', type: 'report' }
  ];

  upcomingTasks = [
    { id: 1, title: 'Review SEO strategy', priority: 'high', dueDate: 'Today' },
    { id: 2, title: 'Update project documentation', priority: 'medium', dueDate: 'Tomorrow' },
    { id: 3, title: 'Client presentation', priority: 'high', dueDate: 'In 2 days' }
  ];

  getActivityIcon(type: string): string {
    const icons: { [key: string]: string } = {
      project: '@tui.folder',
      task: '@tui.check-circle',
      meeting: '@tui.calendar',
      report: '@tui.file-text'
    };
    return icons[type] || '@tui.info';
  }

  getPriorityAppearance(priority: string): string {
    const appearances: { [key: string]: string } = {
      high: 'error',
      medium: 'warning',
      low: 'neutral'
    };
    return appearances[priority] || 'neutral';
  }
}


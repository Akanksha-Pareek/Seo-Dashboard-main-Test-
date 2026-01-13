import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiButton, TuiIcon, TuiTitle } from '@taiga-ui/core';
import { TuiTabs, TuiBadge, TuiAvatar, TuiStatus } from '@taiga-ui/kit';
import { TuiCardLarge } from '@taiga-ui/layout';
import { TableDataComponent, TableColumn, TableAction } from '../../shared/common/table-data/table-data.component';
import { HeadComponent } from '../../shared/common/head/head.component';

export interface EmployeePerformance {
  id: number;
  employeeName: string;
  email: string;
  role: string;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
  lastTaskCompleted?: Date;
  projects: string[];
  averageCompletionTime: string; // in hours
}

export interface ProjectPerformance {
  id: number;
  projectName: string;
  status: string;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
  teamMembers: number;
  employees: Array<{
    name: string;
    assignedTasks: number;
    completedTasks: number;
  }>;
  lastActivity?: Date;
}

export interface TaskDetail {
  id: number;
  taskName: string;
  employeeName: string;
  projectName: string;
  status: string;
  assignedDate: Date;
  completedDate?: Date;
  completionTime?: string; // hours
  priority: string;
}

@Component({
  selector: 'app-performance',
  standalone: true,
  imports: [
    CommonModule,
    TuiButton,
    TuiIcon,
    TuiTitle,
    TuiTabs,
    TuiBadge,
    TuiAvatar,
    TuiStatus,
    TuiCardLarge,
    TableDataComponent,
    HeadComponent
  ],
  templateUrl: './performance.component.html',
  styleUrls: ['./performance.component.scss']
})
export class PerformanceComponent {
  activeTabIndex = 0;
  readonly tabs = ['Employee Performance', 'Project Performance', 'Task Details'];

  // Employee Performance Data
  employeePerformance: EmployeePerformance[] = [
    {
      id: 1,
      employeeName: 'John Doe',
      email: 'john.doe@example.com',
      role: 'Developer',
      totalTasks: 25,
      completedTasks: 20,
      pendingTasks: 5,
      completionRate: 80,
      lastTaskCompleted: new Date('2024-12-15T14:30:00'),
      projects: ['Project Alpha', 'Project Beta', 'Project Gamma'],
      averageCompletionTime: '4.5'
    },
    {
      id: 2,
      employeeName: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'Manager',
      totalTasks: 18,
      completedTasks: 15,
      pendingTasks: 3,
      completionRate: 83.33,
      lastTaskCompleted: new Date('2024-12-15T16:45:00'),
      projects: ['Project Alpha', 'Project Delta'],
      averageCompletionTime: '3.2'
    },
    {
      id: 3,
      employeeName: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      role: 'Developer',
      totalTasks: 30,
      completedTasks: 28,
      pendingTasks: 2,
      completionRate: 93.33,
      lastTaskCompleted: new Date('2024-12-15T10:15:00'),
      projects: ['Project Beta', 'Project Gamma', 'Project Epsilon'],
      averageCompletionTime: '5.1'
    },
    {
      id: 4,
      employeeName: 'Sarah Williams',
      email: 'sarah.williams@example.com',
      role: 'Designer',
      totalTasks: 22,
      completedTasks: 18,
      pendingTasks: 4,
      completionRate: 81.82,
      lastTaskCompleted: new Date('2024-12-14T17:20:00'),
      projects: ['Project Delta', 'Project Zeta'],
      averageCompletionTime: '6.8'
    },
    {
      id: 5,
      employeeName: 'David Brown',
      email: 'david.brown@example.com',
      role: 'Developer',
      totalTasks: 35,
      completedTasks: 32,
      pendingTasks: 3,
      completionRate: 91.43,
      lastTaskCompleted: new Date('2024-12-15T11:00:00'),
      projects: ['Project Alpha', 'Project Gamma', 'Project Epsilon', 'Project Zeta'],
      averageCompletionTime: '4.2'
    },
    {
      id: 6,
      employeeName: 'Emily Davis',
      email: 'emily.davis@example.com',
      role: 'Manager',
      totalTasks: 12,
      completedTasks: 8,
      pendingTasks: 4,
      completionRate: 66.67,
      lastTaskCompleted: new Date('2024-12-13T15:30:00'),
      projects: ['Project Beta'],
      averageCompletionTime: '7.5'
    }
  ];

  // Project Performance Data
  projectPerformance: ProjectPerformance[] = [
    {
      id: 1,
      projectName: 'Project Alpha',
      status: 'Active',
      totalTasks: 45,
      completedTasks: 35,
      pendingTasks: 10,
      completionRate: 77.78,
      teamMembers: 8,
      employees: [
        { name: 'John Doe', assignedTasks: 15, completedTasks: 12 },
        { name: 'Jane Smith', assignedTasks: 10, completedTasks: 8 },
        { name: 'David Brown', assignedTasks: 20, completedTasks: 15 }
      ],
      lastActivity: new Date('2024-12-15T16:45:00')
    },
    {
      id: 2,
      projectName: 'Project Beta',
      status: 'Active',
      totalTasks: 32,
      completedTasks: 25,
      pendingTasks: 7,
      completionRate: 78.13,
      teamMembers: 5,
      employees: [
        { name: 'Jane Smith', assignedTasks: 8, completedTasks: 7 },
        { name: 'Mike Johnson', assignedTasks: 12, completedTasks: 10 },
        { name: 'Emily Davis', assignedTasks: 12, completedTasks: 8 }
      ],
      lastActivity: new Date('2024-12-15T14:30:00')
    },
    {
      id: 3,
      projectName: 'Project Gamma',
      status: 'Completed',
      totalTasks: 58,
      completedTasks: 58,
      pendingTasks: 0,
      completionRate: 100,
      teamMembers: 12,
      employees: [
        { name: 'John Doe', assignedTasks: 10, completedTasks: 10 },
        { name: 'Mike Johnson', assignedTasks: 18, completedTasks: 18 },
        { name: 'David Brown', assignedTasks: 15, completedTasks: 15 }
      ],
      lastActivity: new Date('2024-12-10T12:00:00')
    },
    {
      id: 4,
      projectName: 'Project Delta',
      status: 'Active',
      totalTasks: 28,
      completedTasks: 18,
      pendingTasks: 10,
      completionRate: 64.29,
      teamMembers: 6,
      employees: [
        { name: 'Jane Smith', assignedTasks: 10, completedTasks: 8 },
        { name: 'Sarah Williams', assignedTasks: 18, completedTasks: 10 }
      ],
      lastActivity: new Date('2024-12-14T17:20:00')
    },
    {
      id: 5,
      projectName: 'Project Epsilon',
      status: 'On Hold',
      totalTasks: 40,
      completedTasks: 20,
      pendingTasks: 20,
      completionRate: 50,
      teamMembers: 4,
      employees: [
        { name: 'Mike Johnson', assignedTasks: 20, completedTasks: 12 },
        { name: 'David Brown', assignedTasks: 20, completedTasks: 8 }
      ],
      lastActivity: new Date('2024-12-12T09:30:00')
    },
    {
      id: 6,
      projectName: 'Project Zeta',
      status: 'Active',
      totalTasks: 52,
      completedTasks: 45,
      pendingTasks: 7,
      completionRate: 86.54,
      teamMembers: 10,
      employees: [
        { name: 'Sarah Williams', assignedTasks: 12, completedTasks: 10 },
        { name: 'David Brown', assignedTasks: 15, completedTasks: 14 }
      ],
      lastActivity: new Date('2024-12-15T11:00:00')
    }
  ];

  // Task Details Data
  taskDetails: TaskDetail[] = [
    {
      id: 1,
      taskName: 'Implement user authentication',
      employeeName: 'John Doe',
      projectName: 'Project Alpha',
      status: 'Completed',
      assignedDate: new Date('2024-12-10T09:00:00'),
      completedDate: new Date('2024-12-12T14:30:00'),
      completionTime: '53.5',
      priority: 'High'
    },
    {
      id: 2,
      taskName: 'Design homepage layout',
      employeeName: 'Sarah Williams',
      projectName: 'Project Delta',
      status: 'Completed',
      assignedDate: new Date('2024-12-11T10:00:00'),
      completedDate: new Date('2024-12-14T17:20:00'),
      completionTime: '79.3',
      priority: 'High'
    },
    {
      id: 3,
      taskName: 'Setup database schema',
      employeeName: 'Mike Johnson',
      projectName: 'Project Beta',
      status: 'Completed',
      assignedDate: new Date('2024-12-09T08:00:00'),
      completedDate: new Date('2024-12-10T13:15:00'),
      completionTime: '29.25',
      priority: 'Critical'
    },
    {
      id: 4,
      taskName: 'Write API documentation',
      employeeName: 'David Brown',
      projectName: 'Project Zeta',
      status: 'Pending',
      assignedDate: new Date('2024-12-13T11:00:00'),
      priority: 'Medium'
    },
    {
      id: 5,
      taskName: 'Code review and testing',
      employeeName: 'Jane Smith',
      projectName: 'Project Alpha',
      status: 'Completed',
      assignedDate: new Date('2024-12-14T09:00:00'),
      completedDate: new Date('2024-12-15T16:45:00'),
      completionTime: '31.75',
      priority: 'High'
    },
    {
      id: 6,
      taskName: 'Deploy staging environment',
      employeeName: 'Mike Johnson',
      projectName: 'Project Gamma',
      status: 'Completed',
      assignedDate: new Date('2024-12-08T10:00:00'),
      completedDate: new Date('2024-12-10T12:00:00'),
      completionTime: '50',
      priority: 'Critical'
    },
    {
      id: 7,
      taskName: 'Optimize database queries',
      employeeName: 'David Brown',
      projectName: 'Project Alpha',
      status: 'Pending',
      assignedDate: new Date('2024-12-14T14:00:00'),
      priority: 'Medium'
    },
    {
      id: 8,
      taskName: 'Create user dashboard',
      employeeName: 'Sarah Williams',
      projectName: 'Project Zeta',
      status: 'Pending',
      assignedDate: new Date('2024-12-12T10:00:00'),
      priority: 'High'
    }
  ];

  // Employee Performance Columns
  employeeColumns: TableColumn[] = [
    {
      key: 'employeeName',
      label: 'Employee',
      sortable: true,
      type: 'text',
      width: '180px'
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      type: 'text',
      width: '220px'
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      type: 'chip',
      width: '120px'
    },
    {
      key: 'totalTasks',
      label: 'Total Tasks',
      sortable: true,
      type: 'number',
      width: '100px'
    },
    {
      key: 'completedTasks',
      label: 'Completed',
      sortable: true,
      type: 'number',
      width: '110px'
    },
    {
      key: 'pendingTasks',
      label: 'Pending',
      sortable: true,
      type: 'number',
      width: '100px'
    },
    {
      key: 'completionRate',
      label: 'Completion Rate (%)',
      sortable: true,
      type: 'number',
      width: '140px'
    },
    {
      key: 'lastTaskCompleted',
      label: 'Last Completed',
      sortable: true,
      type: 'date',
      width: '160px'
    },
    {
      key: 'averageCompletionTime',
      label: 'Avg Time (hrs)',
      sortable: true,
      type: 'number',
      width: '130px'
    }
  ];

  // Project Performance Columns
  projectColumns: TableColumn[] = [
    {
      key: 'projectName',
      label: 'Project Name',
      sortable: true,
      type: 'text',
      width: '180px'
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      type: 'status',
      width: '120px'
    },
    {
      key: 'totalTasks',
      label: 'Total Tasks',
      sortable: true,
      type: 'number',
      width: '110px'
    },
    {
      key: 'completedTasks',
      label: 'Completed',
      sortable: true,
      type: 'number',
      width: '110px'
    },
    {
      key: 'pendingTasks',
      label: 'Pending',
      sortable: true,
      type: 'number',
      width: '100px'
    },
    {
      key: 'completionRate',
      label: 'Completion Rate (%)',
      sortable: true,
      type: 'number',
      width: '140px'
    },
    {
      key: 'teamMembers',
      label: 'Team Size',
      sortable: true,
      type: 'number',
      width: '110px'
    },
    {
      key: 'lastActivity',
      label: 'Last Activity',
      sortable: true,
      type: 'date',
      width: '160px'
    }
  ];

  // Task Details Columns
  taskColumns: TableColumn[] = [
    {
      key: 'taskName',
      label: 'Task Name',
      sortable: true,
      type: 'text',
      width: '250px'
    },
    {
      key: 'employeeName',
      label: 'Employee',
      sortable: true,
      type: 'text',
      width: '150px'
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
      key: 'assignedDate',
      label: 'Assigned Date',
      sortable: true,
      type: 'date',
      width: '150px'
    },
    {
      key: 'completedDate',
      label: 'Completed Date',
      sortable: true,
      type: 'date',
      width: '150px'
    },
    {
      key: 'completionTime',
      label: 'Completion Time (hrs)',
      sortable: true,
      type: 'number',
      width: '170px'
    }
  ];

  actions: TableAction[] = [
    {
      label: 'View Details',
      icon: '@tui.eye',
      action: (item: any) => this.viewDetails(item),
      appearance: 'secondary'
    }
  ];

  contextMenuActions: TableAction[] = [
    {
      label: 'View Details',
      action: (item: any) => this.viewDetails(item),
      appearance: 'secondary'
    },
    {
      label: 'Export',
      icon: '@tui.download',
      action: (item: any) => this.exportItem(item),
      appearance: 'secondary'
    }
  ];


  getCurrentData(): any[] {
    switch (this.activeTabIndex) {
      case 0:
        return this.employeePerformance;
      case 1:
        return this.projectPerformance;
      case 2:
        return this.taskDetails;
      default:
        return [];
    }
  }

  getCurrentColumns(): TableColumn[] {
    switch (this.activeTabIndex) {
      case 0:
        return this.employeeColumns;
      case 1:
        return this.projectColumns;
      case 2:
        return this.taskColumns;
      default:
        return [];
    }
  }

  viewDetails(item: any): void {
    console.log('View details:', item);
    // Add detail view logic here
  }

  onRowClick(item: any): void {
    console.log('Row clicked:', item);
    this.viewDetails(item);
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

  // Get summary statistics
  getEmployeeStats() {
    const totalEmployees = this.employeePerformance.length;
    const totalTasks = this.employeePerformance.reduce((sum, emp) => sum + emp.totalTasks, 0);
    const totalCompleted = this.employeePerformance.reduce((sum, emp) => sum + emp.completedTasks, 0);
    const avgCompletionRate = this.employeePerformance.reduce((sum, emp) => sum + emp.completionRate, 0) / totalEmployees;

    return {
      totalEmployees,
      totalTasks,
      totalCompleted,
      avgCompletionRate: Math.round(avgCompletionRate * 100) / 100
    };
  }

  getProjectStats() {
    const totalProjects = this.projectPerformance.length;
    const totalTasks = this.projectPerformance.reduce((sum, proj) => sum + proj.totalTasks, 0);
    const totalCompleted = this.projectPerformance.reduce((sum, proj) => sum + proj.completedTasks, 0);
    const avgCompletionRate = this.projectPerformance.reduce((sum, proj) => sum + proj.completionRate, 0) / totalProjects;

    return {
      totalProjects,
      totalTasks,
      totalCompleted,
      avgCompletionRate: Math.round(avgCompletionRate * 100) / 100
    };
  }

  getTaskStats() {
    const totalTasks = this.taskDetails.length;
    const completedTasks = this.taskDetails.filter(t => t.status === 'Completed').length;
    const pendingTasks = totalTasks - completedTasks;

    return {
      totalTasks,
      completedTasks,
      pendingTasks
    };
  }

  // Helper method to get employee initials
  getEmployeeInitials(name: string): string {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  // Helper method to get status appearance for badges
  getStatusAppearance(status: string): 'positive' | 'negative' | 'warning' | 'info' | 'neutral' {
    const statusLower = (status || '').toLowerCase();
    if (statusLower.includes('completed') || statusLower.includes('active') || statusLower.includes('success')) {
      return 'positive';
    }
    if (statusLower.includes('inactive') || statusLower.includes('suspended') || statusLower.includes('error') || statusLower.includes('failed')) {
      return 'negative';
    }
    if (statusLower.includes('pending') || statusLower.includes('on hold')) {
      return 'warning';
    }
    if (statusLower.includes('on leave') || statusLower.includes('info')) {
      return 'info';
    }
    return 'neutral';
  }

  exportItem(item: any): void {
    console.log('Export item:', item);
    // Add export logic here
  }
}


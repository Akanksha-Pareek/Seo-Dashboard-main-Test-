import { Component, ChangeDetectionStrategy, signal, ViewChild, TemplateRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TuiButton, TuiDataList, TuiDropdown, TuiIcon, TuiTitle } from '@taiga-ui/core';
import { TuiDataListDropdownManager } from '@taiga-ui/kit';
import { TuiCardLarge } from '@taiga-ui/layout';
import { TableDataComponent, TableColumn, TableAction } from '../shared/common/table-data/table-data.component';
import { HeadComponent } from '../shared/common/head/head.component';
import { TaskDetailsDrawerComponent, TaskDetails } from '../shared/common/task-details-drawer/task-details-drawer.component';

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [
    CommonModule,
    TuiButton,
    TuiCardLarge,
    TuiDataList,
    TuiDataListDropdownManager,
    TuiDropdown,
    TuiIcon,
    TuiTitle,
    TableDataComponent,
    HeadComponent,
    TaskDetailsDrawerComponent,
  ],
  templateUrl: './activity.component.html',
  styleUrls: ['./activity.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityComponent implements OnInit {
  @ViewChild('imageCellTemplate') imageCellTemplate!: TemplateRef<any>;
  @ViewChild(TaskDetailsDrawerComponent) taskDetailsDrawer!: TaskDetailsDrawerComponent;
  
  protected readonly selectedActivityType = signal<string>('on page');
  protected readonly isDropdownOpen = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['type']) {
        const type = params['type'];
        if (this.activityTypes.includes(type)) {
          this.selectedActivityType.set(type);
        }
      }
    });
  }

  protected readonly activityTypes = [
    'on page',
    'off page',
    'website',
  ];

  protected selectActivityType(type: string): void {
    this.selectedActivityType.set(type);
    this.isDropdownOpen.set(false);
  }

  protected toggleDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isDropdownOpen.update((open) => !open);
  }

  protected getActivities(): Array<{ id: number; title: string; time: string; type: string }> {
    const type = this.selectedActivityType();
    const activities: { [key: string]: Array<{ id: number; title: string; time: string; type: string }> } = {
      'on page': [
        { id: 1, title: 'Meta tags updated', time: '2 hours ago', type: 'on-page' },
        { id: 2, title: 'Content optimization completed', time: '5 hours ago', type: 'on-page' },
        { id: 3, title: 'Header tags modified', time: '1 day ago', type: 'on-page' },
        { id: 4, title: 'Image alt texts added', time: '2 days ago', type: 'on-page' }
      ],
      'off page': [
        { id: 1, title: 'Backlink acquired', time: '1 hour ago', type: 'off-page' },
        { id: 2, title: 'Social media post published', time: '3 hours ago', type: 'off-page' },
        { id: 3, title: 'Guest post submitted', time: '1 day ago', type: 'off-page' },
        { id: 4, title: 'Directory listing added', time: '3 days ago', type: 'off-page' }
      ],
      'website': [
        { id: 1, title: 'Website speed optimized', time: '4 hours ago', type: 'website' },
        { id: 2, title: 'Mobile responsiveness improved', time: '6 hours ago', type: 'website' },
        { id: 3, title: 'SSL certificate renewed', time: '2 days ago', type: 'website' },
        { id: 4, title: 'Site structure updated', time: '4 days ago', type: 'website' }
      ]
    };
    return activities[type] || [];
  }

  protected getActivityIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'on-page': '@tui.file-text',
      'off-page': '@tui.link',
      'website': '@tui.globe'
    };
    return icons[type] || '@tui.info';
  }

  // Table data for "on page" view
  protected readonly onPageTasks = [
    {
      id: 1,
      taskName: 'Meta Tags Optimization',
      description: 'Updated meta title and description for homepage',
      submittedDate: new Date('2024-01-15'),
      image: 'https://via.placeholder.com/40'
    },
    {
      id: 2,
      taskName: 'Header Tags Update',
      description: 'Modified H1, H2, and H3 tags for better SEO',
      submittedDate: new Date('2024-01-14'),
      image: 'https://via.placeholder.com/40'
    },
    {
      id: 3,
      taskName: 'Image Alt Text Addition',
      description: 'Added descriptive alt texts to all images',
      submittedDate: new Date('2024-01-13'),
      image: 'https://via.placeholder.com/40'
    },
    {
      id: 4,
      taskName: 'Content Optimization',
      description: 'Improved keyword density and content quality',
      submittedDate: new Date('2024-01-12'),
      image: 'https://via.placeholder.com/40'
    },
    {
      id: 5,
      taskName: 'Internal Linking',
      description: 'Added relevant internal links throughout the site',
      submittedDate: new Date('2024-01-11'),
      image: 'https://via.placeholder.com/40'
    }
  ];

  // Table data for "off page" view
  protected readonly offPageTasks = [
    {
      id: 1,
      taskName: 'Article and Submission',
      description: 'asdfghm',
      referenceUrl: 'https://example.com/article',
      date: new Date('2025-08-19'),
      assignName: 'John Doe',
      username: 'View Review'
    },
    {
      id: 2,
      taskName: 'Social Media Post',
      description: 'Published post on social media platforms',
      referenceUrl: 'https://twitter.com/post',
      date: new Date('2024-01-14'),
      assignName: 'Jane Smith',
      username: 'View Review'
    },
    {
      id: 3,
      taskName: 'Guest Post Submission',
      description: 'Submitted guest post to external blog',
      referenceUrl: 'https://blog.example.com',
      date: new Date('2024-01-13'),
      assignName: 'Mike Johnson',
      username: 'View Review'
    },
    {
      id: 4,
      taskName: 'Directory Listing',
      description: 'Added website to directory listings',
      referenceUrl: 'https://directory.example.com',
      date: new Date('2024-01-12'),
      assignName: 'Sarah Williams',
      username: 'View Review'
    },
    {
      id: 5,
      taskName: 'Forum Participation',
      description: 'Active participation in relevant forums',
      referenceUrl: 'https://forum.example.com',
      date: new Date('2024-01-11'),
      assignName: 'David Brown',
      username: 'View Review'
    }
  ];

  // Table data for "website" view
  protected readonly websiteTasks = [
    {
      id: 1,
      taskName: 'Website Speed Optimization',
      referenceUrl: 'https://example.com',
      date: new Date('2024-01-15'),
      assignName: 'John Doe'
    },
    {
      id: 2,
      taskName: 'Mobile Responsiveness',
      referenceUrl: 'https://example.com/mobile',
      date: new Date('2024-01-14'),
      assignName: 'Jane Smith'
    },
    {
      id: 3,
      taskName: 'SSL Certificate Renewal',
      referenceUrl: 'https://example.com',
      date: new Date('2024-01-13'),
      assignName: 'Mike Johnson'
    },
    {
      id: 4,
      taskName: 'Site Structure Update',
      referenceUrl: 'https://example.com/sitemap',
      date: new Date('2024-01-12'),
      assignName: 'Sarah Williams'
    },
    {
      id: 5,
      taskName: 'Server Migration',
      referenceUrl: 'https://example.com',
      date: new Date('2024-01-11'),
      assignName: 'David Brown'
    }
  ];

  protected readonly onPageTableColumns: TableColumn[] = [
    {
      key: 'image',
      label: '',
      sortable: false,
      type: 'custom',
      width: '60px'
    },
    {
      key: 'taskName',
      label: 'Task name',
      sortable: true,
      type: 'text',
      width: '200px'
    },
    {
      key: 'description',
      label: 'Description',
      sortable: true,
      type: 'text',
      width: '300px'
    },
    {
      key: 'submittedDate',
      label: 'Submitted Date',
      sortable: true,
      type: 'date',
      width: '150px'
    }
  ];

  protected readonly offPageTableColumns: TableColumn[] = [
    {
      key: 'taskName',
      label: 'Task name',
      sortable: true,
      type: 'text',
      width: '200px'
    },
    {
      key: 'referenceUrl',
      label: 'Reference URL',
      sortable: true,
      type: 'text',
      width: '300px'
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      type: 'date',
      width: '150px'
    },
    {
      key: 'assignName',
      label: 'Assign Name',
      sortable: true,
      type: 'text',
      width: '150px'
    }
  ];

  protected readonly websiteTableColumns: TableColumn[] = [
    {
      key: 'taskName',
      label: 'Task name',
      sortable: true,
      type: 'text',
      width: '200px'
    },
    {
      key: 'referenceUrl',
      label: 'Reference URL',
      sortable: true,
      type: 'text',
      width: '300px'
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      type: 'date',
      width: '150px'
    },
    {
      key: 'assignName',
      label: 'Assign Name',
      sortable: true,
      type: 'text',
      width: '150px'
    }
  ];

  protected readonly tableActions: TableAction[] = [
    {
      label: 'View',
      icon: '@tui.eye',
      action: (task: any) => this.viewTask(task),
      appearance: 'secondary'
    },
    {
      label: 'Edit',
      icon: '@tui.pencil',
      action: (task: any) => this.editTask(task),
      appearance: 'secondary'
    },
    {
      label: 'Delete',
      icon: '@tui.trash',
      action: (task: any) => this.deleteTask(task),
      appearance: 'destructive'
    }
  ];

  protected viewTask(task: any): void {
    const taskDetails: TaskDetails = {
      id: task.id,
      taskName: task.taskName,
      description: task.description,
      submittedDate: task.submittedDate || task.date,
      username: task.assignName || task.username,
      taskType: this.selectedActivityType(),
      suggestions: task.suggestions,
      referenceUrl: task.referenceUrl,
      date: task.date,
      assignName: task.assignName
    };
    this.taskDetailsDrawer.openDrawer(taskDetails);
  }

  protected editTask(task: any): void {
    console.log('Edit task:', task);
  }

  protected deleteTask(task: any): void {
    console.log('Delete task:', task);
  }

  get rows(): any[] {
    if (this.selectedActivityType() === 'on page') {
      return this.onPageTasks;
    } else if (this.selectedActivityType() === 'off page') {
      return this.offPageTasks;
    }
    return [];
  }

  get tableColumns(): TableColumn[] {
    if (this.selectedActivityType() === 'on page') {
      return this.onPageTableColumns;
    } else if (this.selectedActivityType() === 'off page') {
      return this.offPageTableColumns;
    } else if (this.selectedActivityType() === 'website') {
      return this.websiteTableColumns;
    }
    return [];
  }

  get tableData(): any[] {
    if (this.selectedActivityType() === 'on page') {
      return this.onPageTasks;
    } else if (this.selectedActivityType() === 'off page') {
      return this.offPageTasks;
    } else if (this.selectedActivityType() === 'website') {
      return this.websiteTasks;
    }
    return [];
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

  onRowClick(task: any): void {
    console.log('Task clicked:', task);
  }

  getSubtitle(): string {
    let count = 0;
    if (this.selectedActivityType() === 'on page') {
      count = this.onPageTasks.length;
    } else if (this.selectedActivityType() === 'off page') {
      count = this.offPageTasks.length;
    } else if (this.selectedActivityType() === 'website') {
      count = this.websiteTasks.length;
    } else {
      count = this.getActivities().length;
    }
    return `${count} items • Sorted by latest • Updated ${this.getLastUpdatedTime()}`;
  }
}


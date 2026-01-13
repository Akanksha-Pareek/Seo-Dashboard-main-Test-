import { Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiButton, TuiIcon, TuiTitle } from '@taiga-ui/core';
import { TableDataComponent, TableColumn, TableAction } from '../../shared/common/table-data/table-data.component';
import { HeadComponent } from '../../shared/common/head/head.component';
import { AddProjectDialogComponent, ProjectData } from '../../shared/common/add-project-dialog/add-project-dialog.component';
import { ProjectDetailsDrawerComponent } from '../../shared/common/project-details-drawer/project-details-drawer.component';
import { AuthService } from '../../core/auth/auth.service';
import { UserRole } from '../../core/models/user.model';

export interface Project {
  id: number;
  name: string;
  status: string;
  manager: string;
  employee?: string;
  startDate: Date;
  endDate?: Date;
  projectType?: string;
  websiteUrl?: string;
  targetLocation?: string;
  // SEO tab fields
  projectName?: string;
  projectUrl?: string;
  websiteAdmin?: string;
  adminPassword?: string;
  loginLink?: string;
  gmailId?: string;
  gmailPassword?: string;
  googleSearchConsoleId?: string;
  consolePassword?: string;
  gaId?: string;
  gaPassword?: string;
  tagManagerId?: string;
  tagManagerPassword?: string;
  numberOfKeyword?: number;
  // Website tab fields
  websiteName?: string;
  hostingUsername?: string;
  // Logo
  logo?: string | File;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule,
    TuiButton,
    TuiIcon,
    TuiTitle,
    TableDataComponent,
    HeadComponent,
    AddProjectDialogComponent,
    ProjectDetailsDrawerComponent
  ],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  @ViewChild(AddProjectDialogComponent) addProjectDialog!: AddProjectDialogComponent;
  @ViewChild(ProjectDetailsDrawerComponent) projectDetailsDrawer!: ProjectDetailsDrawerComponent;
  private authService = inject(AuthService);

  get canCreateProject(): boolean {
    return this.authService.hasRole([UserRole.SuperAdmin]);
  }

  get rows(): Project[] {
    return this.projects;
  }

  projects: Project[] = [
    {
      id: 1,
      name: 'SEO Optimization Project',
      status: 'Active',
      manager: 'John Smith',
      projectType: 'SEO',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-12-31'),
      websiteUrl: 'https://www.example.com',
      targetLocation: 'United States',
      projectName: 'SEO Optimization Project',
      projectUrl: 'https://www.example.com',
      websiteAdmin: 'admin@example.com',
      adminPassword: 'admin_pass_123',
      loginLink: 'https://www.example.com/wp-admin',
      gmailId: 'seo.project@gmail.com',
      gmailPassword: 'gmail_password_123',
      googleSearchConsoleId: 'GSC-123456789',
      consolePassword: 'console_pass_123',
      gaId: 'UA-123456789-1',
      gaPassword: 'ga_password_123',
      tagManagerId: 'GTM-ABCD1234',
      tagManagerPassword: 'gtm_password_123',
      numberOfKeyword: 50,
      logo: 'https://via.placeholder.com/200x200/4CAF50/FFFFFF?text=SEO+Logo',
    },
    {
      id: 2,
      name: 'E-commerce Website',
      status: 'Completed',
      manager: 'Sarah Williams',
      projectType: 'Website',
      startDate: new Date('2024-02-10'),
      endDate: new Date('2024-08-20'),
      websiteUrl: 'https://www.ecommerce-site.com',
      websiteName: 'E-commerce Website',
      hostingUsername: 'admin_user',
      logo: 'https://via.placeholder.com/200x200/2196F3/FFFFFF?text=E-commerce',
    },
    {
      id: 3,
      name: 'Local Business SEO',
      status: 'On Hold',
      manager: 'Michael Johnson',
      projectType: 'SEO',
      startDate: new Date('2024-03-01'),
      endDate: new Date('2025-03-01'),
      websiteUrl: 'https://www.localbusiness.com',
      targetLocation: 'United Kingdom',
      projectName: 'Local Business SEO',
      projectUrl: 'https://www.localbusiness.com',
      websiteAdmin: 'admin@localbusiness.com',
      adminPassword: 'local_admin_456',
      loginLink: 'https://www.localbusiness.com/admin',
      gmailId: 'local.seo@gmail.com',
      gmailPassword: 'local_gmail_456',
      googleSearchConsoleId: 'GSC-987654321',
      consolePassword: 'local_console_456',
      gaId: 'UA-987654321-1',
      gaPassword: 'local_ga_456',
      tagManagerId: 'GTM-XYZ9876',
      tagManagerPassword: 'local_gtm_456',
      numberOfKeyword: 75,
      logo: 'https://via.placeholder.com/200x200/FF9800/FFFFFF?text=Local+SEO',
    },
    {
      id: 4,
      name: 'Corporate Website',
      status: 'Active',
      manager: 'Emily Davis',
      projectType: 'Website',
      startDate: new Date('2024-04-15'),
      endDate: new Date('2024-10-15'),
      websiteUrl: 'https://www.corporate-site.com',
      websiteName: 'Corporate Website',
      hostingUsername: 'corp_admin',
    },
    {
      id: 5,
      name: 'Tech Startup SEO',
      status: 'Planning',
      manager: 'David Brown',
      projectType: 'SEO',
      startDate: new Date('2024-05-01'),
      endDate: new Date('2025-05-01'),
      websiteUrl: 'https://www.techstartup.com',
      targetLocation: 'Canada',
      projectName: 'Tech Startup SEO',
      projectUrl: 'https://www.techstartup.com',
      websiteAdmin: 'admin@techstartup.com',
      adminPassword: 'tech_admin_789',
      loginLink: 'https://www.techstartup.com/wp-admin',
      gmailId: 'tech.seo@gmail.com',
      gmailPassword: 'tech_gmail_789',
      googleSearchConsoleId: 'GSC-456789123',
      consolePassword: 'tech_console_789',
      gaId: 'UA-456789123-1',
      gaPassword: 'tech_ga_789',
      tagManagerId: 'GTM-MNO4567',
      tagManagerPassword: 'tech_gtm_789',
      numberOfKeyword: 100,
    },
    {
      id: 6,
      name: 'Blog Website',
      status: 'Active',
      manager: 'Lisa Anderson',
      projectType: 'Website',
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-12-31'),
      websiteUrl: 'https://www.blog-site.com',
      websiteName: 'Blog Website',
      hostingUsername: 'blog_admin',
    },
    {
      id: 7,
      name: 'Healthcare SEO Campaign',
      status: 'Active',
      manager: 'Robert Taylor',
      projectType: 'SEO',
      startDate: new Date('2024-07-10'),
      endDate: new Date('2025-07-10'),
      websiteUrl: 'https://www.healthcare-clinic.com',
      targetLocation: 'Australia',
      projectName: 'Healthcare SEO Campaign',
      projectUrl: 'https://www.healthcare-clinic.com',
      websiteAdmin: 'admin@healthcare-clinic.com',
      adminPassword: 'health_admin_321',
      loginLink: 'https://www.healthcare-clinic.com/admin',
      gmailId: 'health.seo@gmail.com',
      gmailPassword: 'health_gmail_321',
      googleSearchConsoleId: 'GSC-321654987',
      consolePassword: 'health_console_321',
      gaId: 'UA-321654987-1',
      gaPassword: 'health_ga_321',
      tagManagerId: 'GTM-PQR3210',
      tagManagerPassword: 'health_gtm_321',
      numberOfKeyword: 125,
    },
    {
      id: 8,
      name: 'Portfolio Website',
      status: 'Completed',
      manager: 'Jennifer Martinez',
      projectType: 'Website',
      startDate: new Date('2024-01-20'),
      endDate: new Date('2024-07-20'),
      websiteUrl: 'https://www.portfolio-site.com',
      websiteName: 'Portfolio Website',
      hostingUsername: 'portfolio_user',
    },
  ];

  columns: TableColumn[] = [
    {
      key: 'name',
      label: 'Project Name',
      sortable: true,
      type: 'text',
      width: '200px'
    },
    {
      key: 'projectType',
      label: 'Project Type',
      sortable: true,
      type: 'chip',
      width: '150px'
    },

    {
      key: 'manager',
      label: 'Manager',
      sortable: true,
      type: 'text',
      width: '150px'
    },
    {
      key: 'startDate',
      label: 'Start Date',
      sortable: true,
      type: 'date',
      width: '130px'
    },
    {
      key: 'endDate',
      label: 'End Date',
      sortable: true,
      type: 'date',
      width: '130px'
    },
    {
      key: 'websiteUrl',
      label: 'Website URL',
      sortable: true,
      type: 'text',
      width: '150px'
    },
    {
      key: 'targetLocation',
      label: 'Target Location',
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
    }
  ];

  actions: TableAction[] = [
    {
      label: 'View',
      icon: '@tui.eye',
      action: (project: Project) => this.viewProject(project),
      appearance: 'secondary'
    }
  ];

  get contextMenuActions(): TableAction[] {
    const actions: TableAction[] = [
      {
        label: 'View',
        action: (project: Project) => this.viewProject(project),
        appearance: 'secondary'
      }
    ];

    if (this.authService.hasRole([UserRole.Client, UserRole.Manager])) {
      actions.push({
        label: 'Notes',
        action: (project: Project) => this.openNotes(project),
        appearance: 'secondary',
        icon: '@tui.file-text'
      });
    }

    if (this.authService.hasRole([UserRole.SuperAdmin])) {
      actions.push(
        {
          label: 'Edit',
          action: (project: Project) => this.editProject(project),
          appearance: 'secondary'
        },
       
        {
          label: 'Delete',
          action: (project: Project) => this.deleteProject(project),
          appearance: 'destructive'
        }
      );
    }

    return actions;
  }

  viewProject(project: Project): void {
    console.log('View project:', project);
    if (this.projectDetailsDrawer) {
      this.projectDetailsDrawer.openDrawer(project);
    } else {
      console.error('ProjectDetailsDrawerComponent not found');
    }
  }

  editProject(project: Project): void {
    console.log('Edit project:', project);
    const projectData: ProjectData = {
      manager: project.manager,
      employee: project.employee,
      projectName: project.projectName || project.name,
      projectUrl: project.projectUrl || project.websiteUrl,
      targetLocation: project.targetLocation,
      startDate: project.startDate,
      endDate: project.endDate,
      websiteAdmin: project.websiteAdmin,
      adminPassword: project.adminPassword,
      loginLink: project.loginLink,
      gmailId: project.gmailId,
      gmailPassword: project.gmailPassword,
      googleSearchConsoleId: project.googleSearchConsoleId,
      consolePassword: project.consolePassword,
      gaId: project.gaId,
      gaPassword: project.gaPassword,
      tagManagerId: project.tagManagerId,
      tagManagerPassword: project.tagManagerPassword,
      numberOfKeyword: project.numberOfKeyword,
      logo: project.logo,
      // Website tab fields
      websiteName: project.websiteName,
      websiteUrl: project.websiteUrl,
      hostingUsername: project.hostingUsername,
    };
    this.addProjectDialog.openEditMode(project.id, projectData);
  }

  deleteProject(project: Project): void {
    console.log('Delete project:', project);
    if (confirm(`Are you sure you want to delete ${project.name}?`)) {
      this.projects = this.projects.filter(p => p.id !== project.id);
    }
  }

  onRowClick(project: Project): void {
    console.log('Project clicked:', project);
    // Add navigation or detail view logic here
  }

  createNewProject(): void {
    console.log('Create new project');
    this.addProjectDialog.openDrawerPublic();
  }

  onProjectCreated(): void {
    // Handle project creation - refresh list or add new project
    console.log('Project created');
  }

  onProjectUpdated(): void {
    // Handle project update - refresh list
    console.log('Project updated');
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

  upgradeProject(project: Project): void {
    console.log('Upgrade project:', project);
    // Add upgrade logic here
  }

  suspendProject(project: Project): void {
    console.log('Suspend project:', project);
    // Add suspend logic here
  }

  openNotes(project: Project): void {
    console.log('Open notes for project:', project);
    alert(`Opening notes for ${project.name}`);
  }
}


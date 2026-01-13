import { Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiButton, TuiIcon, TuiTitle, TuiDialogService } from '@taiga-ui/core';
import { TUI_CONFIRM, type TuiConfirmData } from '@taiga-ui/kit';
import { TableDataComponent, TableColumn, TableAction } from '../../shared/common/table-data/table-data.component';
import { HeadComponent } from '../../shared/common/head/head.component';
import { TeamDrawerComponent } from '../../shared/common/team-drawer/team-drawer.component';
import { AuthService } from '../../core/auth/auth.service';
import { UserRole } from '../../core/models/user.model';

export interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  department: string;
  joinDate: Date;
  tasks: number;
  projects: number;
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [
    CommonModule,
    TuiButton,
    TuiIcon,
    TuiTitle,
    TableDataComponent,
    HeadComponent,
    TeamDrawerComponent
  ],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss']
})
export class TeamComponent {
  @ViewChild(TeamDrawerComponent) teamDrawer!: TeamDrawerComponent;
  private readonly dialogs = inject(TuiDialogService);
  private authService = inject(AuthService);

  get canAddMember(): boolean {
    return this.authService.hasRole([UserRole.SuperAdmin]);
  }

  get rows(): TeamMember[] {
    return this.teamMembers;
  }

  teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'Admin',
      status: 'Active',
      department: 'Management',
      joinDate: new Date('2023-01-15'),
      tasks: 12,
      projects: 5
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'Manager',
      status: 'Active',
      department: 'Operations',
      joinDate: new Date('2023-03-01'),
      tasks: 8,
      projects: 3
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      role: 'Developer',
      status: 'Active',
      department: 'Engineering',
      joinDate: new Date('2023-05-10'),
      tasks: 15,
      projects: 7
    },
    {
      id: 4,
      name: 'Sarah Williams',
      email: 'sarah.williams@example.com',
      role: 'Designer',
      status: 'Active',
      department: 'Design',
      joinDate: new Date('2023-06-20'),
      tasks: 10,
      projects: 4
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david.brown@example.com',
      role: 'Developer',
      status: 'Active',
      department: 'Engineering',
      joinDate: new Date('2023-08-15'),
      tasks: 18,
      projects: 6
    },
    {
      id: 6,
      name: 'Emily Davis',
      email: 'emily.davis@example.com',
      role: 'Manager',
      status: 'On Leave',
      department: 'Operations',
      joinDate: new Date('2023-02-10'),
      tasks: 5,
      projects: 2
    }
  ];

  columns: TableColumn[] = [
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      type: 'text',
      width: '200px'
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      type: 'text',
      width: '250px'
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      type: 'chip',
      width: '120px'
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      type: 'status',
      width: '120px'
    },
    {
      key: 'department',
      label: 'Department',
      sortable: true,
      type: 'text',
      width: '150px'
    },
    {
      key: 'joinDate',
      label: 'Join Date',
      sortable: true,
      type: 'date',
      dateFormat: 'dateOnly',
      width: '130px'
    },
    {
      key: 'tasks',
      label: 'Tasks',
      sortable: true,
      type: 'number',
      width: '100px'
    },
    {
      key: 'projects',
      label: 'Projects',
      sortable: true,
      type: 'number',
      width: '100px'
    }
  ];

  actions: TableAction[] = [
    {
      label: 'View',
      icon: '@tui.eye',
      action: (member: TeamMember) => this.viewMember(member),
      appearance: 'secondary'
    }
  ];

  get contextMenuActions(): TableAction[] {
    const actions: TableAction[] = [
      {
        label: 'View',
        action: (member: TeamMember) => this.viewMember(member),
        appearance: 'secondary'
      }
    ];

    if (this.authService.hasRole([UserRole.SuperAdmin])) {
      actions.push(
        {
          label: 'Edit',
          action: (member: TeamMember) => this.editMember(member),
          appearance: 'secondary'
        },
        {
          label: 'Remove',
          action: (member: TeamMember) => this.removeMember(member),
          appearance: 'destructive'
        }
      );
    }

    return actions;
  }

  viewMember(member: TeamMember): void {
    console.log('View member:', member);
    // Open drawer in view mode (read-only)
    if (this.teamDrawer) {
      // Map TeamMember to the format expected by drawer
      const memberData = {
        id: member.id,
        name: member.name,
        email: member.email,
        phone: '', // Add phone if available in TeamMember
        role: member.role,
        role_id: member.id,
        project: null,
        projectId: null,
        seo_access: []
      };
      this.teamDrawer.openDrawerForView(memberData);
    }
  }

  editMember(member: TeamMember): void {
    console.log('Edit member:', member);
    // Open drawer with member data for editing
    if (this.teamDrawer) {
      // Map TeamMember to the format expected by drawer
      const memberData = {
        id: member.id,
        name: member.name,
        email: member.email,
        phone: '', // Add phone if available in TeamMember
        role: member.role,
        role_id: member.id, // Use member id as role_id if needed
        project: null, // Add project if available
        projectId: null,
        seo_access: [] // Add SEO access if available
      };
      this.teamDrawer.openDrawerWithMember(memberData);
    }
  }

  removeMember(member: TeamMember): void {
    console.log('Remove member:', member);

    // Open Taiga UI confirmation dialog
    const data: TuiConfirmData = {
      content: `Are you sure you want to remove ${member.name} from the team? This action cannot be undone.`,
      yes: 'Remove',
      no: 'Cancel',
    };

    this.dialogs
      .open<boolean>(TUI_CONFIRM, {
        label: 'Confirm Removal',
        size: 's',
        data,
      })
      .subscribe({
        next: (confirmed: boolean) => {
          if (confirmed) {
            this.teamMembers = this.teamMembers.filter(m => m.id !== member.id);
            console.log('Member removed:', member.name);
          }
        }
      });
  }

  onRowClick(member: TeamMember): void {
    console.log('Member clicked:', member);
    // Add navigation or detail view logic here
  }

  createNewMember(): void {
    console.log('Create new team member');
    // Open drawer for creating new member
    if (this.teamDrawer) {
      this.teamDrawer.openDrawer();
    }
  }

  onTeamMemberCreated(memberData: any): void {
    console.log('Team member created/updated:', memberData);

    if (memberData) {
      // Check if this is an update (has id and exists in list)
      if (memberData.id) {
        const existingIndex = this.teamMembers.findIndex(m => m.id === memberData.id);
        if (existingIndex >= 0) {
          // Update existing member
          this.teamMembers[existingIndex] = {
            ...this.teamMembers[existingIndex],
            name: memberData.nameValue || memberData.name || this.teamMembers[existingIndex].name,
            email: memberData.emailValue || memberData.email || this.teamMembers[existingIndex].email,
            role: memberData.role?.name || memberData.role || this.teamMembers[existingIndex].role,
          };
          console.log('Member updated:', this.teamMembers[existingIndex]);
          return;
        }
      }

      // Add new member
      const newMember: TeamMember = {
        id: this.teamMembers.length + 1,
        name: memberData.nameValue || memberData.name || '',
        email: memberData.emailValue || memberData.email || '',
        role: memberData.role?.name || memberData.role || 'Member',
        status: 'Active',
        department: memberData.department || 'General',
        joinDate: new Date(),
        tasks: 0,
        projects: 0
      };
      this.teamMembers = [newMember, ...this.teamMembers];
      console.log('New member added:', newMember);
    }
  }

  assignProject(member: TeamMember): void {
    console.log('Assign project to member:', member);
    // Add assign project logic here
  }

  suspendMember(member: TeamMember): void {
    console.log('Suspend member:', member);
    // Add suspend logic here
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

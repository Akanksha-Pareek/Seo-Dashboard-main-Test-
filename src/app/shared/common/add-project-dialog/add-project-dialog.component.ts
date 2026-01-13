import {
  ChangeDetectionStrategy,
  Component,
  signal,
  OnInit,
  Output,
  EventEmitter,
  ChangeDetectorRef,
} from '@angular/core';
import {
  AsyncPipe,
  CommonModule,
  NgIf,
} from '@angular/common';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import {
  TuiDay,
} from '@taiga-ui/cdk';
import {
  TuiButton,
  TuiTitle,
    TuiError,
    TuiIcon,
  TuiLabel,
  TuiTextfield,
  TuiNotification,
  TuiPopup,
  TuiLink,
} from '@taiga-ui/core';
import {
  TuiDrawer,
  TuiChevron,
  TuiDataListWrapper,
  TuiFieldErrorPipe,
  TuiInputNumber,
  TuiSelect,
  TuiPassword,
  TuiInputFiles,
  TuiFiles,
  TuiFile,
  type TuiFileLike,
  TuiFileRejectedPipe,
  TuiAvatar,
  TuiTabs,
  TuiInputDate,
} from '@taiga-ui/kit';
import {
  TuiInputDateModule,
  TuiInputModule,
  TuiTextfieldControllerModule,
} from '@taiga-ui/legacy';
import {
  TuiHeader,
  TuiForm,
} from '@taiga-ui/layout';
import { InputHeading } from '../input-heading/input-heading.component';
import { finalize, map, type Observable, of, Subject, switchMap, timer } from 'rxjs';

export interface ProjectData {
  projectName?: string;
  projectUrl?: string;
  targetLocation?: string;
  startDate?: Date;
  endDate?: Date;
  manager?: string;
  employee?: string;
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
  logo?: TuiFileLike | File | string;
  // Website tab fields
  websiteName?: string;
  websiteUrl?: string;
  hostingUsername?: string;
}

@Component({
  standalone: true,
  selector: 'app-add-project-dialog',
  templateUrl: './add-project-dialog.component.html',
  styleUrls: ['./add-project-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AsyncPipe,
    TuiButton,
    TuiDrawer,
    TuiHeader,
    TuiTitle,
    TuiChevron,
    TuiDataListWrapper,
    TuiFieldErrorPipe,
    TuiInputNumber,
    TuiSelect,
    TuiPassword,
    TuiForm,
    TuiError,
    TuiIcon,
    TuiLabel,
    TuiTextfield,
    TuiNotification,
    TuiPopup,
    TuiLink,
    TuiInputDateModule,
    TuiInputModule,
    TuiTextfieldControllerModule,
    TuiInputFiles,
    TuiFiles,
    TuiFile,
    TuiFileRejectedPipe,
    TuiAvatar,
    TuiTabs,
    NgIf,
    InputHeading,
    TuiInputDate,
  ],
})
export class AddProjectDialogComponent implements OnInit {
  protected readonly open = signal(false);
  protected readonly submissionStatus = signal<'idle' | 'success' | 'error'>('idle');
  
  // Edit mode properties
  protected readonly isEditMode = signal(false);
  protected readonly currentProjectId = signal<number | null>(null);
  protected readonly currentProjectData = signal<ProjectData | null>(null);

  // Tabs
  protected activeItemIndex = 0;

  // Managers list for dropdown
  protected readonly managers = [
    'John Smith',
    'Sarah Williams',
    'Michael Johnson',
    'Emily Davis',
    'David Brown',
    'Lisa Anderson',
    'Robert Taylor',
    'Jennifer Martinez',
  ];

  // Employees list for dropdown
  protected readonly employees = [
    'Alex Thompson',
    'Maria Garcia',
    'James Wilson',
    'Sophia Lee',
    'Daniel Martinez',
    'Emma Johnson',
    'Christopher Brown',
    'Olivia Davis',
    'Matthew Taylor',
    'Isabella White',
  ];

  // Event emitters
  @Output() projectUpdated = new EventEmitter<void>();
  @Output() projectCreated = new EventEmitter<void>();

  protected readonly logoControl = new FormControl<TuiFileLike | null>(
    null,
    Validators.required,
  );

  protected readonly failedFiles$ = new Subject<TuiFileLike | null>();
  protected readonly loadingFiles$ = new Subject<TuiFileLike | null>();
  protected readonly loadedFiles$ = this.logoControl.valueChanges.pipe(
    switchMap((file) => this.processFile(file)),
  );

  protected projectForm = new FormGroup({
    managerValue: new FormControl('', Validators.required),
    employeeValue: new FormControl('', Validators.required),
    projectNameValue: new FormControl('', Validators.required),
    projectUrlValue: new FormControl('', Validators.required),
    targetLocationValue: new FormControl('', Validators.required),
    startDateValue: new FormControl(new TuiDay(2024, 0, 1), Validators.required),
    endDateValue: new FormControl(new TuiDay(2024, 11, 31), Validators.required),
    websiteAdminValue: new FormControl('', Validators.required),
    adminPasswordValue: new FormControl('', Validators.required),
    loginLinkValue: new FormControl('', Validators.required),
    gmailIdValue: new FormControl('', [Validators.required, Validators.email]),
    gmailPasswordValue: new FormControl('', Validators.required),
    googleSearchConsoleIdValue: new FormControl('', Validators.required),
    consolePasswordValue: new FormControl('', Validators.required),
    gaIdValue: new FormControl('', Validators.required),
    gaPasswordValue: new FormControl('', Validators.required),
    tagManagerIdValue: new FormControl('', Validators.required),
    tagManagerPasswordValue: new FormControl('', Validators.required),
    numberOfKeywordValue: new FormControl(0, [Validators.required, Validators.min(0)]),
    // Website tab form controls
    websiteNameValue: new FormControl('', Validators.required),
    websiteUrlValue: new FormControl(''), // Optional field
    hostingUsernameValue: new FormControl('', Validators.required),
  });

  constructor(
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    // Initialize component
  }

  // Method to open drawer
  protected openDrawer(): void {
    if (!this.isEditMode()) {
      this.currentProjectId.set(null);
      this.currentProjectData.set(null);
    }
    
    this.open.set(true);
    
    setTimeout(() => {
      if (!this.isEditMode()) {
        this.resetFormToDefaults();
      }
      this.cdr.detectChanges();
    }, 50);
  }

  // Method to close drawer
  protected closeDrawer(): void {
    if (this.isEditMode()) {
      this.isEditMode.set(false);
      this.currentProjectId.set(null);
      this.currentProjectData.set(null);
    }
    
    this.open.set(false);
    
    setTimeout(() => {
      this.resetEditMode();
      this.cdr.detectChanges();
    }, 100);
  }

  // Method to reset form to default values
  private resetFormToDefaults(): void {
    this.projectForm.reset();
    this.logoControl.setValue(null);
    
    // Reset active tab to Website (0)
    this.activeItemIndex = 0;
    
    this.projectForm.patchValue({
      startDateValue: new TuiDay(2024, 0, 1),
      endDateValue: new TuiDay(2024, 11, 31),
      numberOfKeywordValue: 0,
    });
    
    this.ensureFormInitialized();
  }

  // Method to ensure form is properly initialized
  private ensureFormInitialized(): void {
    Object.keys(this.projectForm.controls).forEach(key => {
      const control = this.projectForm.get(key);
      if (control) {
        control.markAsPristine();
        control.markAsUntouched();
      }
    });
    
    this.cdr.detectChanges();
  }

  // Method to reset edit mode
  private resetEditMode(): void {
    this.isEditMode.set(false);
    this.currentProjectId.set(null);
    this.currentProjectData.set(null);
    
    this.resetFormToDefaults();
    this.cdr.detectChanges();
  }

  // Public method to open in edit mode
  public openEditMode(projectId: number, projectData: ProjectData): void {
    this.isEditMode.set(true);
    this.currentProjectId.set(projectId);
    this.currentProjectData.set(projectData);
    
    // Set active tab based on project type
    const projectType = this.detectProjectType(projectData);
    if (projectType === 'Website') {
      this.activeItemIndex = 0; // Website tab
    } else if (projectType === 'SEO') {
      this.activeItemIndex = 1; // SEO tab
    }
    
    this.open.set(true);
    this.openDrawer();
    
    setTimeout(() => {
      this.populateFormWithProjectData(projectData);
    }, 300);
  }

  // Method to detect project type from project data
  private detectProjectType(projectData: ProjectData): 'Website' | 'SEO' | null {
    // Check if it's a Website project (has websiteName or hostingUsername)
    if (projectData.websiteName || projectData.hostingUsername) {
      return 'Website';
    }
    // Check if it's an SEO project (has projectName, websiteAdmin, gmailId, etc.)
    if (projectData.projectName || projectData.websiteAdmin || projectData.gmailId || 
        projectData.googleSearchConsoleId || projectData.gaId || projectData.tagManagerId) {
      return 'SEO';
    }
    return null;
  }

  // Method to check if Website tab should be disabled
  protected isWebsiteTabDisabled(): boolean {
    if (!this.isEditMode()) {
      return false;
    }
    const projectData = this.currentProjectData();
    if (!projectData) {
      return false;
    }
    return this.detectProjectType(projectData) === 'SEO';
  }

  // Method to check if SEO tab should be disabled
  protected isSeoTabDisabled(): boolean {
    if (!this.isEditMode()) {
      return false;
    }
    const projectData = this.currentProjectData();
    if (!projectData) {
      return false;
    }
    return this.detectProjectType(projectData) === 'Website';
  }

  // Method to populate form with project data
  private populateFormWithProjectData(project: ProjectData): void {
    setTimeout(() => {
      const formData = {
        managerValue: project.manager || '',
        employeeValue: project.employee || '',
        projectNameValue: project.projectName || '',
        projectUrlValue: project.projectUrl || '',
        targetLocationValue: project.targetLocation || '',
        startDateValue: project.startDate ? TuiDay.fromLocalNativeDate(new Date(project.startDate)) : new TuiDay(2024, 0, 1),
        endDateValue: project.endDate ? TuiDay.fromLocalNativeDate(new Date(project.endDate)) : new TuiDay(2024, 11, 31),
        websiteAdminValue: project.websiteAdmin || '',
        adminPasswordValue: project.adminPassword || '',
        loginLinkValue: project.loginLink || '',
        gmailIdValue: project.gmailId || '',
        gmailPasswordValue: project.gmailPassword || '',
        googleSearchConsoleIdValue: project.googleSearchConsoleId || '',
        consolePasswordValue: project.consolePassword || '',
        gaIdValue: project.gaId || '',
        gaPasswordValue: project.gaPassword || '',
        tagManagerIdValue: project.tagManagerId || '',
        tagManagerPasswordValue: project.tagManagerPassword || '',
        numberOfKeywordValue: project.numberOfKeyword || 0,
        // Website tab fields
        websiteNameValue: project.websiteName || '',
        websiteUrlValue: project.websiteUrl || '',
        hostingUsernameValue: project.hostingUsername || '',
      };
      
      this.projectForm.patchValue(formData);
      
      // Handle logo if provided
      if (project.logo) {
        if (project.logo instanceof File) {
          this.logoControl.setValue(project.logo);
        } else if (typeof project.logo === 'string') {
          // If it's a URL string, we might need to fetch it or handle it differently
          // For now, we'll set it as is if it's a File-like object
          this.logoControl.setValue(project.logo as any);
        } else {
          this.logoControl.setValue(project.logo);
        }
      }
      
      this.cdr.detectChanges();
    }, 300);
  }

  // Form submission method
  protected onSubmit(): void {
    if (this.projectForm.valid) {
      const formData = this.projectForm.value;

      // Validate required fields
      const requiredFields = {
        managerValue: formData.managerValue,
        employeeValue: formData.employeeValue,
        projectNameValue: formData.projectNameValue,
        projectUrlValue: formData.projectUrlValue,
        targetLocationValue: formData.targetLocationValue,
        startDateValue: formData.startDateValue,
        websiteAdminValue: formData.websiteAdminValue,
        adminPasswordValue: formData.adminPasswordValue,
        loginLinkValue: formData.loginLinkValue,
        gmailIdValue: formData.gmailIdValue,
        gmailPasswordValue: formData.gmailPasswordValue,
        googleSearchConsoleIdValue: formData.googleSearchConsoleIdValue,
        consolePasswordValue: formData.consolePasswordValue,
        gaIdValue: formData.gaIdValue,
        gaPasswordValue: formData.gaPasswordValue,
        tagManagerIdValue: formData.tagManagerIdValue,
        tagManagerPasswordValue: formData.tagManagerPasswordValue,
        numberOfKeywordValue: formData.numberOfKeywordValue,
        // Website tab fields
        websiteNameValue: formData.websiteNameValue,
        hostingUsernameValue: formData.hostingUsernameValue,
      };

      const missingFields = Object.entries(requiredFields)
        .filter(([key, value]) => !value && value !== 0)
        .map(([key]) => key);

      if (missingFields.length > 0) {
        this.submissionStatus.set('error');
        setTimeout(() => {
          this.submissionStatus.set('idle');
        }, 3000);
        return;
      }

      // Prepare project data
      const projectData: ProjectData = {
        manager: formData.managerValue || '',
        employee: formData.employeeValue || '',
        projectName: formData.projectNameValue || '',
        projectUrl: formData.projectUrlValue || '',
        targetLocation: formData.targetLocationValue || '',
        startDate: formData.startDateValue?.toLocalNativeDate() || new Date(),
        endDate: formData.endDateValue?.toLocalNativeDate(),
        websiteAdmin: formData.websiteAdminValue || '',
        adminPassword: formData.adminPasswordValue || '',
        loginLink: formData.loginLinkValue || '',
        gmailId: formData.gmailIdValue || '',
        gmailPassword: formData.gmailPasswordValue || '',
        googleSearchConsoleId: formData.googleSearchConsoleIdValue || '',
        consolePassword: formData.consolePasswordValue || '',
        gaId: formData.gaIdValue || '',
        gaPassword: formData.gaPasswordValue || '',
        tagManagerId: formData.tagManagerIdValue || '',
        tagManagerPassword: formData.tagManagerPasswordValue || '',
        numberOfKeyword: formData.numberOfKeywordValue || 0,
        logo: this.logoControl.value ? (this.logoControl.value as File) : undefined,
        // Website tab fields
        websiteName: formData.websiteNameValue || '',
        websiteUrl: formData.websiteUrlValue || '',
        hostingUsername: formData.hostingUsernameValue || '',
      };

      // Check if we're in edit mode
      const isEdit = this.isEditMode() && this.currentProjectId() !== null;
      
      if (isEdit) {
        // Update existing project
        // Emit update event (parent component will handle the actual update)
        this.projectUpdated.emit();
        
        // Close the drawer
        this.closeDrawer();

        // Set success status
        this.submissionStatus.set('success');

        // Reset after delay
        setTimeout(() => {
          this.resetEditMode();
          this.submissionStatus.set('idle');
        }, 1000);
      } else {
        // Create new project
        // Emit create event (parent component will handle the actual creation)
        this.projectCreated.emit();
        
        // Close the drawer
        this.closeDrawer();

        // Set success status
        this.submissionStatus.set('success');

        // Reset after delay
        setTimeout(() => {
          this.resetEditMode();
          this.submissionStatus.set('idle');
        }, 1000);
      }

    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.projectForm.controls).forEach(key => {
        const control = this.projectForm.get(key);
        control?.markAsTouched();
      });
      
      // Set error status
      this.submissionStatus.set('error');

      // Reset error status after 3 seconds
      setTimeout(() => {
        this.submissionStatus.set('idle');
      }, 3000);
    }
  }

  protected onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.onSubmit();
    }
  }

  protected onClick(tab: string): void {
    // Prevent tab switching if disabled in edit mode
    if (this.isEditMode()) {
      if (tab === 'Website' && this.isWebsiteTabDisabled()) {
        return;
      }
      if (tab === 'SEO' && this.isSeoTabDisabled()) {
        return;
      }
    }
    
    // Handle tab click - switch between Website (0) and SEO (1)
    if (tab === 'Website') {
      this.activeItemIndex = 0;
    } else if (tab === 'SEO') {
      this.activeItemIndex = 1;
    }
    this.cdr.detectChanges();
  }

  protected removeFile(): void {
    this.logoControl.setValue(null);
    this.cdr.detectChanges();
  }

  protected processFile(file: TuiFileLike | null): Observable<TuiFileLike | null> {
    this.failedFiles$.next(null);

    if (this.logoControl.invalid || !file) {
      return of(null);
    }

    this.loadingFiles$.next(file);

    return timer(1000).pipe(
      map(() => {
        if (Math.random() > 0.5) {
          return file;
        }

        this.failedFiles$.next(file);

        return null;
      }),
      finalize(() => this.loadingFiles$.next(null)),
    );
  }

  // Public method to open drawer (called from parent)
  public openDrawerPublic(): void {
    this.openDrawer();
  }

  // Public method to open drawer with prefill values
  public openDrawerWithPrefill(prefillData?: Partial<ProjectData>): void {
    if (!this.isEditMode()) {
      this.currentProjectId.set(null);
      this.currentProjectData.set(null);
    }
    
    this.open.set(true);
    
    setTimeout(() => {
      if (prefillData) {
        // Convert partial data to full ProjectData with defaults
        const fullProjectData: ProjectData = {
          manager: prefillData.manager || '',
          employee: prefillData.employee || '',
          projectName: prefillData.projectName || '',
          projectUrl: prefillData.projectUrl || '',
          targetLocation: prefillData.targetLocation || '',
          startDate: prefillData.startDate || new Date(),
          endDate: prefillData.endDate,
          websiteAdmin: prefillData.websiteAdmin || '',
          adminPassword: prefillData.adminPassword || '',
          loginLink: prefillData.loginLink || '',
          gmailId: prefillData.gmailId || '',
          gmailPassword: prefillData.gmailPassword || '',
          googleSearchConsoleId: prefillData.googleSearchConsoleId || '',
          consolePassword: prefillData.consolePassword || '',
          gaId: prefillData.gaId || '',
          gaPassword: prefillData.gaPassword || '',
          tagManagerId: prefillData.tagManagerId || '',
          tagManagerPassword: prefillData.tagManagerPassword || '',
          numberOfKeyword: prefillData.numberOfKeyword || 0,
          logo: prefillData.logo,
          // Website tab fields
          websiteName: prefillData.websiteName || '',
          websiteUrl: prefillData.websiteUrl || '',
          hostingUsername: prefillData.hostingUsername || '',
        };
        this.populateFormWithProjectData(fullProjectData);
      } else {
        this.resetFormToDefaults();
      }
      this.cdr.detectChanges();
    }, 50);
  }
}

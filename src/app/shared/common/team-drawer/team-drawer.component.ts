import {
  ChangeDetectionStrategy,
  Component,
  signal,
  Input,
  Output,
  EventEmitter,
  ChangeDetectorRef,
  ViewChild,
  ElementRef,
  inject,
} from '@angular/core';
import {
  AsyncPipe,
  CommonModule,
} from '@angular/common';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormsModule,
  FormArray,
  FormBuilder,
} from '@angular/forms';
import {
  TuiIdentityMatcher,
  TuiValidationError,
} from '@taiga-ui/cdk';
import {
  TuiButton,
  TuiLink,
  TuiPopup,
  TuiScrollbar,
  TuiTitle,
  TuiError,
  TuiGroup,
  TuiIcon,
  TuiLabel,
  TuiTextfield,
  TuiNotification,
  TuiDialogService,
} from '@taiga-ui/core';
import {
  TuiBadge,
  TuiDrawer,
  TuiTabs,
  TuiBlock,
  TuiCheckbox,
  TuiChevron,
  TuiDataListWrapper,
  TuiFieldErrorPipe,
  TuiInputNumber,
  TuiPassword,
  TuiRadio,
  TuiSelect,
  TuiTooltip,
  tuiInputPhoneInternationalOptionsProvider,
  TuiFilterByInputPipe,
  TuiStringifyContentPipe,
  TuiSwitch,
  TuiRadioList,
  TuiAvatar,
  TuiMultiSelect,
  tuiValidationErrorsProvider,
} from '@taiga-ui/kit';
import {
  TuiInputDateModule,
  TuiInputModule,
  TuiInputPhoneModule,
  TuiInputSliderModule,
  TuiInputTimeModule,
  TuiTextfieldControllerModule,
  TuiMultiSelectModule,
} from '@taiga-ui/legacy';
import {
  TuiHeader,
  TuiNavigation,
  TuiForm,
} from '@taiga-ui/layout';
import type { TuiCountryIsoCode } from '@taiga-ui/i18n';
import { TuiInputPhoneInternational } from '@taiga-ui/experimental';
import { TuiSortCountriesPipe } from '@taiga-ui/kit';

import { getCountries } from 'libphonenumber-js';
import { defer } from 'rxjs';
import { TuiComboBoxModule } from '@taiga-ui/legacy';
import { InputHeading } from '../input-heading/input-heading.component';
import { TuiInitialsPipe } from '@taiga-ui/core';

@Component({
  standalone: true,
  selector: 'app-team-drawer',
  templateUrl: './team-drawer.component.html',
  styleUrl: './team-drawer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AsyncPipe,

    // Taiga UI
    TuiButton,
    TuiDrawer,
    TuiHeader,
    TuiNavigation,
    TuiPopup,
    TuiTabs,
    TuiTitle,
    TuiChevron,
    TuiDataListWrapper,
    TuiFieldErrorPipe,
    TuiInputNumber,
    TuiPassword,
    TuiRadio,
    TuiSelect,
    TuiForm,
    TuiError,
    TuiIcon,
    TuiLabel,
    TuiTextfield,
    TuiNotification,
    TuiInputDateModule,
    TuiInputModule,
    TuiInputPhoneModule,
    TuiInputTimeModule,
    TuiTextfieldControllerModule,
    TuiInputPhoneInternational,
    TuiSortCountriesPipe,
    TuiComboBoxModule,
    InputHeading,
    TuiRadioList,
    TuiInputPhoneInternational,
    TuiSortCountriesPipe,
    TuiAvatar,
    TuiInitialsPipe,
    TuiMultiSelectModule,
    TuiBadge,
    TuiCheckbox,
    TuiStringifyContentPipe,
  ],
  providers: [
    tuiInputPhoneInternationalOptionsProvider({
      metadata: defer(() =>
        import('libphonenumber-js/max/metadata').then(m => m.default),
      ),
    }),
    tuiValidationErrorsProvider({
      required: 'This field is required',
      email: 'Please enter a valid email address',
      minlength: ({ requiredLength, actualLength }: { requiredLength: number; actualLength: number }) =>
        `Minimum ${requiredLength} characters required (currently ${actualLength})`,
      maxlength: ({ requiredLength, actualLength }: { requiredLength: number; actualLength: number }) =>
        `Maximum ${requiredLength} characters allowed (currently ${actualLength})`,
    }),
  ],
})
export class TeamDrawerComponent {
  @Input() showProjectDropdown: boolean = true;
  @Input() showPermissions: boolean = true;
  @Input() stepType: string = 'default';
  @Output() teamMembersCreated = new EventEmitter<any>();
  protected readonly open = signal(false);
  protected readonly submissionStatus = signal<'idle' | 'success' | 'error'>('idle');

  // ==== Modules/Permissions selection state ====
  protected moduleVisibilityMap = new Map<string, boolean>();
  protected modulesData: Array<{ id: string; name: string; childModules?: Array<{ id: string; name: string }> }> = [];
  public selectAllModulesIndeterminate = signal(false);

  // Separate form container for module controls
  protected modulesForm: FormGroup = new FormGroup({
    selectAllModulesControl: new FormControl(false),
  });

  get selectAllModulesControl(): FormControl<boolean> {
    return this.modulesForm.get('selectAllModulesControl') as FormControl<boolean>;
  }

  // Public method to open the drawer
  public openDrawer(): void {
    this.open.set(true);
    // Initialize modules when drawer opens
    this.loadAllModulesForInvite();
    // Ensure form is enabled for new member
    this.isViewMode = false;
    this.teamMembersForm.enable();
    this.projectForm.enable();
  }

  // Public method to open the drawer in view mode (read-only)
  public openDrawerForView(member: any): void {
    this.openDrawerWithMember(member, true);
  }

  // Public method to open the drawer and pre-fill form for editing
  public openDrawerWithMember(member: any, viewMode: boolean = false): void {
    this.open.set(true);
    
    console.log('🔵 ' + (viewMode ? 'VIEW' : 'EDIT') + ' MODE - Member Data:', member);
    
    // Initialize modules when drawer opens
    this.loadAllModulesForInvite();
    
    // Clear saved members array for edit/view mode
    this.savedMembers = [];
    
    // Set mode flags FIRST
    this.isViewMode = viewMode;
    this.isEditing = !viewMode;
    this.editingIndex = 0;
    this.editingMemberId = member.id || member.user_id || null;
    
    // Disable form in view mode
    if (viewMode) {
      this.teamMembersForm.disable();
      this.projectForm.disable();
    } else {
      this.teamMembersForm.enable();
      this.projectForm.enable();
    }
    
    console.log('🔵 EDIT MODE ACTIVATED - Member ID:', this.editingMemberId);

    // Patch the form with the member's data
    const currentMember = this.teamMembers.at(0) as FormGroup;
    if (currentMember) {
      currentMember.patchValue({
        nameValue: member.name || member.firstName || member.nameValue || '',
        roleGenderValue: member.gender ? { name: member.gender } : (member.roleGenderValue || null),
        phoneValue: member.phone || member.phoneValue || '',
        emailValue: member.email || member.emailValue || '',
        passwordValue: '' // Do not pre-fill password for security
      });
    }
    
    // Remove required validator from password field in edit mode
    const passwordControl = currentMember.get('passwordValue');
    if (passwordControl) {
      passwordControl.setValidators([Validators.minLength(8)]);
      passwordControl.updateValueAndValidity();
    }
    
    // Set phone value for display
    this.phoneValue = member.phone || '';
    
    // Pre-fill role
    if (member.role_id || member.role) {
      // Try to find role by name first (for string role names)
      let roleToSet = this.roleList.find((r: any) => 
        r.name === member.role || r.name.toLowerCase() === (member.role || '').toLowerCase()
      );
      
      // If not found by name, try by ID
      if (!roleToSet && member.role_id) {
        roleToSet = this.roleList.find((r: any) => r.id === member.role_id);
      }
      
      if (roleToSet) {
        console.log('🔵 Setting role:', roleToSet);
        this.teamMembersForm.patchValue({ role: roleToSet });
        this.selectedRole = roleToSet;
      } else {
        console.warn('🔵 Role not found:', member.role, member.role_id);
      }
    }
    
    // Pre-fill project
    if (member.projectId || member.projectIds) {
      const projectId = member.projectId || (member.projectIds && member.projectIds[0]);
      if (projectId) {
        setTimeout(() => {
          const project = this.projectList.find((p: any) => p.id === projectId);
          if (project) {
            console.log('🔵 Setting project:', project);
            this.projectFormControl.setValue(project);
          }
        }, 100);
      }
    }
    
    // Pre-fill SEO access
    if (member.seo_access && Array.isArray(member.seo_access) && member.seo_access.length > 0) {
      const seoAccess = member.seo_access[0];
      console.log('🔵 SEO Access:', seoAccess);
      
      setTimeout(() => {
        if (seoAccess.keywordResearch !== undefined) {
          const keywordControl = this.getChildModuleControl('seo_services', 'keyword_research');
          keywordControl.setValue(seoAccess.keywordResearch);
        }
        
        if (seoAccess.contentCreation !== undefined) {
          const contentControl = this.getChildModuleControl('seo_services', 'content_creation');
          contentControl.setValue(seoAccess.contentCreation);
        }
        
        if (seoAccess.linkBuilding !== undefined) {
          const linkControl = this.getChildModuleControl('seo_services', 'link_building');
          linkControl.setValue(seoAccess.linkBuilding);
        }
        
        if (seoAccess.analytics && Array.isArray(seoAccess.analytics)) {
          const analyticsModule = this.modulesData.find(m => m.id === 'Analytics & Reporting');
          if (analyticsModule && analyticsModule.childModules) {
            seoAccess.analytics.forEach((analyticsId: string) => {
              const control = this.getChildModuleControl('Analytics & Reporting', analyticsId);
              control.setValue(true);
            });
          }
        }
        
        this.updateSelectAllState();
      }, 500);
    }
    
    console.log('🔵 Form patched with member data');
  }

  public onPhoneFocus(): void {
    try {
      console.log('[TeamDrawer] Phone input focus');
    } catch {}
  }

  public onPhoneClick(event: MouseEvent): void {
    try {
      console.log('[TeamDrawer] Phone input click', event);
    } catch {}
  }

  @ViewChild('phoneInputRef')
  private phoneInputRef?: ElementRef<HTMLInputElement>;

  // Public method to close the drawer
  public closeDrawer(): void {
    this.open.set(false);
    this.resetAllFormValues();
  }
  
  // Reset all form values to initial state
  private resetAllFormValues(): void {
    const currentMember = this.teamMembers.at(0) as FormGroup;
    currentMember.reset();
    
    const passwordControl = currentMember.get('passwordValue');
    if (passwordControl) {
      passwordControl.setValidators([Validators.required, Validators.minLength(8)]);
      passwordControl.updateValueAndValidity();
    }
    
    this.teamMembersForm.patchValue({ role: null });
    this.projectFormControl.setValue(null);
    this.phoneValue = '';
    this.savedMembers = [];
    this.isEditing = false;
    this.editingIndex = -1;
    this.editingMemberId = null;
    this.selectedRole = null;
    this.isViewMode = false;
    this.resetPermissionsSelection();
    this.submissionStatus.set('idle');
    // Re-enable form when closing
    this.teamMembersForm.enable();
    this.projectForm.enable();
  }

  // Public method to reset the form to blank for new member
  public resetFormToBlank(): void {
    const currentMember = this.teamMembers.at(0) as FormGroup;
    currentMember.patchValue({
      nameValue: '',
      roleGenderValue: null,
      phoneValue: '',
      emailValue: '',
      passwordValue: ''
    });
    
    const passwordControl = currentMember.get('passwordValue');
    if (passwordControl) {
      passwordControl.setValidators([Validators.required, Validators.minLength(8)]);
      passwordControl.updateValueAndValidity();
    }
    
    this.teamMembersForm.patchValue({ role: null });
    this.phoneValue = '';
    this.isEditing = false;
    this.editingIndex = -1;
    this.editingMemberId = null;
    this.isViewMode = false;
  }

  // Method to add a member and always reset edit state and form
  protected onAddAnother(): void {
    this.saveMember();
    this.isEditing = false;
    this.editingIndex = -1;
    this.editingMemberId = null;
    const currentMember = this.teamMembers.at(0) as FormGroup;
    currentMember.reset();
    
    const passwordControl = currentMember.get('passwordValue');
    if (passwordControl) {
      passwordControl.setValidators([Validators.required, Validators.minLength(8)]);
      passwordControl.updateValueAndValidity();
    }
    
    this.phoneValue = '';
    this.teamMembersForm.patchValue({ role: null });
    this.projectFormControl.setValue(null);
    this.resetPermissionsSelection();
  }

  // Form array for multiple team members
  protected teamMembersForm: FormGroup;

  protected projectForm: FormGroup = new FormGroup({
    project: new FormControl(null),
  });

  get projectFormControl(): FormControl {
    return this.projectForm.get('project') as FormControl;
  }

  protected projects: any[] = [
    { name: 'Project 1', id: 1 },
    { name: 'Project 2', id: 2 },
    { name: 'Project 3', id: 3 },
  ];

  get teamMembers(): FormArray {
    return this.teamMembersForm.get('members') as FormArray;
  }

  // Method to create a new member form group
  private createMemberFormGroup(): FormGroup {
    return this.fb.group({
      nameValue: ['', [Validators.required, Validators.minLength(2)]],
      roleGenderValue: [null],
      phoneValue: ['', [Validators.required, Validators.minLength(10)]],
      emailValue: ['', [Validators.required, Validators.email]],
      passwordValue: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  protected addTeamMember(): void {
    this.teamMembers.push(this.createMemberFormGroup());
  }

  protected removeTeamMember(index: number): void {
    if (this.teamMembers.length > 1) {
      this.teamMembers.removeAt(index);
    }
  }

  protected getMemberFormGroup(index: number): FormGroup {
    return this.teamMembers.at(index) as FormGroup;
  }

  protected hasFormData(): boolean {
    const firstMember = this.teamMembers.at(0) as FormGroup;
    if (!firstMember) return false;
    const name = firstMember.get('nameValue')?.value;
    const email = firstMember.get('emailValue')?.value;
    return !!(name && email);
  }

  // Array to store saved members data
  protected savedMembers: any[] = [];

  public getSavedMembers(): any[] {
    return this.savedMembers;
  }

  // Track if we're currently in edit mode
  protected isEditing = false;
  protected editingIndex = -1;
  protected editingMemberId: string | null = null;
  protected selectedRole: any = null;
  
  // Track if we're in view mode (read-only)
  protected isViewMode = false;

  // Method to save current member data and clear form
  protected saveMember(): void {
    const currentMember = this.teamMembers.at(0) as FormGroup;
    const name = currentMember.get('nameValue')?.value;
    const email = currentMember.get('emailValue')?.value;

    if (name && email) {
      const memberData = currentMember.value;
      const role = this.teamMembersForm.get('role')?.value;
      let selectedProject = this.projectFormControl.value;

      const selectedPermissions = this.getSelectedPermissions();

      if (this.isEditing && this.editingIndex >= 0 && this.savedMembers[this.editingIndex]) {
        const currentSeoAccess = this.getCurrentSeoAccess();
        
        this.savedMembers[this.editingIndex] = {
          ...memberData,
          genderValue: memberData.roleGenderValue?.name || memberData.genderValue || 'Male',
          permissions: selectedPermissions,
          role: role,
          project: selectedProject,
          seoAccess: currentSeoAccess,
          id: this.savedMembers[this.editingIndex]?.id || Date.now()
        };
      } else {
        const currentSeoAccess = this.getCurrentSeoAccess();
        
        this.savedMembers.push({
          ...memberData,
          genderValue: memberData.roleGenderValue?.name || memberData.genderValue || 'Male',
          permissions: selectedPermissions,
          role: role,
          project: selectedProject,
          seoAccess: currentSeoAccess,
          id: Date.now()
        });
        
        console.log('💾 Saved member with role:', role?.name, 'project:', selectedProject?.name, 'SEO access:', currentSeoAccess);
      }

      currentMember.reset();
      this.phoneValue = '';
      this.isEditing = false;
      this.editingIndex = -1;
      this.editingMemberId = null;

      this.submissionStatus.set('success');
      setTimeout(() => {
        this.submissionStatus.set('idle');
      }, 2000);
    } else {
      this.submissionStatus.set('error');
      setTimeout(() => {
        this.submissionStatus.set('idle');
      }, 3000);
    }
  }

  protected saveCurrentEdit(): void {
    const currentMember = this.teamMembers.at(0) as FormGroup;
    const name = currentMember.get('nameValue')?.value;
    const email = currentMember.get('emailValue')?.value;

    if (name && email && this.isEditing && this.editingIndex >= 0 && this.savedMembers[this.editingIndex]) {
      const memberData = currentMember.value;
      const selectedPermissions = this.getSelectedPermissions();
      const role = this.teamMembersForm.get('role')?.value;
      const selectedProject = this.projectFormControl.value;
      const currentSeoAccess = this.getCurrentSeoAccess();

      this.savedMembers[this.editingIndex] = {
        ...memberData,
        genderValue: memberData.roleGenderValue?.name || memberData.genderValue || 'Male',
        permissions: selectedPermissions,
        role: role,
        project: selectedProject,
        seoAccess: currentSeoAccess,
        id: this.savedMembers[this.editingIndex]?.id || Date.now()
      };
    }
  }

  protected canSaveMember(): boolean {
    const currentMember = this.teamMembers.at(0) as FormGroup;
    if (!currentMember) return false;

    const name = currentMember.get('nameValue')?.value;
    const email = currentMember.get('emailValue')?.value;

    const role = this.teamMembersForm.get('role')?.value;
    return !!(name && email);
  }

  protected canSubmitForm(): boolean {
    const hasSavedMembers = this.savedMembers.length > 0;
    const hasCurrentData = this.canSaveMember();
    const hasRole = !!this.teamMembersForm.get('role')?.value;
    return (hasSavedMembers || hasCurrentData) && hasRole;
  }

  protected editMember(index: number): void {
    if (this.isEditing && this.editingIndex >= 0 && this.editingIndex !== index) {
      this.saveCurrentEdit();
    }

    const memberToEdit = this.savedMembers[index];
    if (memberToEdit) {
      const currentMember = this.teamMembers.at(0) as FormGroup;
      currentMember.patchValue({
        nameValue: memberToEdit.nameValue,
        roleGenderValue: memberToEdit.roleGenderValue,
        phoneValue: memberToEdit.phoneValue,
        emailValue: memberToEdit.emailValue,
        passwordValue: memberToEdit.passwordValue
      });

      this.teamMembersForm.patchValue({
        role: memberToEdit.role
      });
      
      if (memberToEdit.project) {
        this.projectFormControl.setValue(memberToEdit.project);
      }

      this.phoneValue = memberToEdit.phoneValue;
      this.isEditing = true;
      this.editingIndex = index;
    }
  }

  protected readonly genderList = [
    { name: 'Male' },
    { name: 'Female' },
  ];

  protected projectList: any[] = [
    { id: '1', name: 'Project 1' },
    { id: '2', name: 'Project 2' },
    { id: '3', name: 'Project 3' },
  ];

  protected loadingProjects = signal(false);

  get projectListForDisplay(): any[] {
    return this.projectList;
  }

  protected readonly countries = getCountries();
  protected countryIsoCode: TuiCountryIsoCode = 'IN';
  protected phoneValue = '';

  // Role list with SEO-focused roles
  protected roleList: any[] = [
    {
      id: 'a3d27252-b527-4602-b177-df86e0571fe6',
      name: 'SEO Admin',
      icon: 'assets/images/icons/admin.svg',
      color: 'var(--tui-chart-categorical-00)',
      backgroundColor: 'var(--tui-service-selection-background)',
      gender: 'male',
      description: 'Full access to all SEO projects, team management, analytics, and settings. Can create projects, assign team members, and manage all SEO activities.'
    },
    {
      id: '22e7dabd-c113-451a-a10a-c64fee5b96da',
      name: 'SEO Manager',
      icon: 'assets/images/icons/manager.svg',
      color: 'var(--tui-chart-categorical-00)',
      backgroundColor: 'var(--tui-service-selection-background)',
      gender: 'male',
      description: 'Manages SEO projects and team members. Can view reports, assign tasks, manage keywords, and oversee content creation. Best suited for project leads.'
    },
    {
      id: '453e2732-e778-452c-ac2a-edaae08fa97f',
      name: 'SEO Specialist',
      icon: 'assets/images/icons/operator.svg',
      color: 'var(--tui-chart-categorical-00)',
      backgroundColor: 'var(--tui-service-selection-background)',
      gender: 'male',
      description: 'Day-to-day SEO operations. Can research keywords, create content, build links, and manage on-page SEO. No access to team management or billing.'
    },
    {
      id: 'b22da3b1-1854-49b9-8438-43ae6f44565a',
      name: 'Content Writer',
      icon: 'assets/images/icons/accountant.svg',
      color: 'var(--tui-chart-categorical-00)',
      backgroundColor: 'var(--tui-service-selection-background)',
      gender: 'male',
      description: 'Focuses on content creation and optimization. Can create and edit content, manage blog posts, and optimize for SEO. Limited access to analytics.'
    },
    {
      id: 'c413d430-4939-4365-9e34-53712a39e785',
      name: 'Analyst',
      icon: 'assets/images/icons/viewer.svg',
      color: 'var(--tui-chart-categorical-00)',
      backgroundColor: 'var(--tui-service-selection-background)',
      gender: 'male',
      description: 'Read-only access to analytics, reports, and performance data. Ideal for data analysts, consultants, or stakeholders who need to monitor SEO performance.'
    }
  ];

  protected loadingRoles = signal(false);

  protected readonly identityMatcher: TuiIdentityMatcher<any> = (a, b) => {
    if (!a || !b) return false;
    if (a.id !== undefined && b.id !== undefined) {
      return a.id === b.id;
    }
    return a.name === b.name;
  };

  public getProjectsForDisplay() {
    return this.projects;
  }

  public trackByCode(index: number, item: any): any {
    return item.id ?? item.code ?? index;
  }

  private readonly dialogs = inject(TuiDialogService);

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    // Initialize team members form array with role control
    this.teamMembersForm = this.fb.group({
      members: this.fb.array([this.createMemberFormGroup()]),
      role: [null, Validators.required]
    });

    // Subscribe to role changes
    this.teamMembersForm.get('role')?.valueChanges.subscribe(selectedRole => {
      if (selectedRole) {
        this.onRoleSelectionChange(selectedRole);
      }
    });

    // Initialize module visibility and controls
    this.loadAllModulesForInvite();
    this.selectAllModulesControl.valueChanges.subscribe((checked: boolean | null) => {
      if (checked === true) {
        this.modulesData.forEach(module => {
          const mainControl = this.getMainModuleControl(module.id);
          mainControl.setValue(true);
          module.childModules?.forEach(child => {
            const control = this.getChildModuleControl(module.id, child.id);
            control.setValue(true);
          });
        });
      } else if (checked === false) {
        this.modulesData.forEach(module => {
          const mainControl = this.getMainModuleControl(module.id);
          mainControl.setValue(false);
          module.childModules?.forEach(child => {
            const control = this.getChildModuleControl(module.id, child.id);
            control.setValue(false);
          });
        });
      }
      this.updateSelectAllState();
    });
  }

  protected readonly stringify = (item: { name: string; code: string }): string =>
    `${item.name}`;

  protected readonly stringifyState = (item: { name: string; code: string }): string =>
    `${item.name}`;

  protected readonly stringifyGender = (item: { name: string; icon: string; color: string; backgroundColor: string }): string =>
    `${item.name}`;

  protected readonly stringifyProject = (item: { name: string; id: number }): string =>
    `${item.name}`;

  protected hasVisibleErrors(controlName: string, memberIndex: number): boolean {
    const memberForm = this.teamMembers.at(memberIndex) as FormGroup;
    const control = memberForm.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);

      if (control instanceof FormControl) {
        control.markAsTouched();
      } else if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Form submission method - without API calls
  protected onSubmit(): void {
    // Don't submit in view mode
    if (this.isViewMode) {
      return;
    }
    
    console.log('🔴 onSubmit START - Edit Mode?', this.isEditing, 'Member ID:', this.editingMemberId);
    
    this.markFormGroupTouched(this.teamMembersForm);

    let selectedRole = this.teamMembersForm.get('role')?.value;

    if (!selectedRole && this.selectedRole) {
      selectedRole = this.selectedRole;
    }

    if (!selectedRole) {
      console.log('❌ No role selected');
      this.submissionStatus.set('error');
      setTimeout(() => {
        this.submissionStatus.set('idle');
      }, 3000);
      return;
    }

    const firstMember = this.teamMembers.at(0) as FormGroup;
    console.log('🔍 Form validation - isEditing:', this.isEditing, 'firstMember.invalid:', firstMember?.invalid, 'savedMembers.length:', this.savedMembers.length);
    
    if (!this.isEditing && firstMember && firstMember.invalid && this.savedMembers.length === 0) {
      console.log('❌ Form validation failed - not in edit mode');
      this.submissionStatus.set('error');
      setTimeout(() => {
        this.submissionStatus.set('idle');
      }, 3000);
      return;
    }
    
    if (this.isEditing && this.editingMemberId) {
      const currentMember = this.teamMembers.at(0) as FormGroup;
      const memberData = currentMember.value;
      
      // Get role and project
      const role = this.teamMembersForm.get('role')?.value || this.selectedRole;
      const project = this.projectFormControl.value;
      const seoAccess = this.getCurrentSeoAccess();
      
      // Build complete member data for edit
      const updatedMemberData = {
        ...memberData,
        id: this.editingMemberId,
        role: role,
        project: project,
        seoAccess: seoAccess,
        permissions: this.getSelectedPermissions()
      };
      
      this.submissionStatus.set('success');
      
      // Emit the updated member data
      this.teamMembersCreated.emit(updatedMemberData);
      
      setTimeout(() => {
        this.closeDrawer();
      }, 1000);
      
      return;
    }
    
    if (this.canSaveMember()) {
      this.saveMember();
    }

    if (this.savedMembers.length === 0) {
      this.submissionStatus.set('error');
      setTimeout(() => {
        this.submissionStatus.set('idle');
      }, 3000);
      return;
    }

    this.submissionStatus.set('success');

    // Emit the saved members data instead of calling API
    const latestMember = this.savedMembers.length > 0 ? this.savedMembers[this.savedMembers.length - 1] : null;
    this.teamMembersCreated.emit(latestMember);

    if (this.stepType !== 'parking-manager') {
      setTimeout(() => {
        this.closeDrawer();
      }, 1000);
    }
  }

  protected toggleModuleVisibility(moduleId: string): void {
    const current = this.moduleVisibilityMap.get(moduleId) || false;
    this.moduleVisibilityMap.forEach((_, key) => this.moduleVisibilityMap.set(key, false));
    if (!current) this.moduleVisibilityMap.set(moduleId, true);
  }

  protected isModuleVisible(moduleId: string): boolean {
    return this.moduleVisibilityMap.get(moduleId) || false;
  }

  protected getModuleSelectedCount(module: any): number {
    if (!module.childModules) return 0;
    return module.childModules.filter((child: any) => this.getChildModuleControl(module.id, child.id).value).length;
  }

  protected toggleModuleChildren(module: any): void {
    if (!module.childModules) return;
    const count = this.getModuleSelectedCount(module);
    const allSelected = count === module.childModules.length;
    const someSelected = count > 0 && count < module.childModules.length;
    const newValue = someSelected || !allSelected;

    this.getMainModuleControl(module.id).setValue(newValue);
    module.childModules.forEach((child: any) => {
      this.getChildModuleControl(module.id, child.id).setValue(newValue);
    });
    this.updateSelectAllState();
  }

  protected isModuleIndeterminate(module: any): boolean {
    const count = this.getModuleSelectedCount(module);
    return count > 0 && count < (module.childModules?.length || 0);
  }

  protected onChildModuleChange(module: any): void {
    const count = this.getModuleSelectedCount(module);
    const total = module.childModules?.length || 0;
    if (count === 0) this.getMainModuleControl(module.id).setValue(false);
    else if (count === total) this.getMainModuleControl(module.id).setValue(true);
    this.updateSelectAllState();
  }

  protected getChildModuleControl(moduleId: string, childId: string): FormControl {
    const name = `module_${moduleId}_${childId}`;
    let control = this.modulesForm.get(name) as FormControl;
    if (!control) {
      control = new FormControl(false);
      (this.modulesForm as any).addControl(name, control);
    }
    return control;
  }

  protected getMainModuleControl(moduleId: string): FormControl {
    const name = `module_main_${moduleId}`;
    let control = this.modulesForm.get(name) as FormControl;
    if (!control) {
      control = new FormControl(false);
      (this.modulesForm as any).addControl(name, control);
    }
    return control;
  }

  private initializeModuleControls(): void {
    this.modulesData.forEach(module => {
      const main = `module_main_${module.id}`;
      if (!this.modulesForm.get(main)) (this.modulesForm as any).addControl(main, new FormControl(false));
      module.childModules?.forEach(child => {
        const childName = `module_${module.id}_${child.id}`;
        if (!this.modulesForm.get(childName)) (this.modulesForm as any).addControl(childName, new FormControl(false));
      });
    });
  }

  private setupChildModuleListeners(): void {
    this.modulesData.forEach(module => {
      module.childModules?.forEach(child => {
        const controlName = `module_${module.id}_${child.id}`;
        const ctrl = this.modulesForm.get(controlName);
        ctrl?.valueChanges.subscribe(() => this.updateSelectAllState());
      });
    });
  }

  private updateSelectAllState(): void {
    let total = 0;
    let selected = 0;
    this.modulesData.forEach(module => {
      const mainCtrl = this.getMainModuleControl(module.id);
      total++;
      if (mainCtrl.value) selected++;
      module.childModules?.forEach(child => {
        total++;
        if (this.getChildModuleControl(module.id, child.id).value) selected++;
      });
    });
    const allSelected = total > 0 && selected === total;
    const someSelected = selected > 0 && selected < total;
    this.selectAllModulesIndeterminate.set(someSelected);
    this.selectAllModulesControl.setValue(allSelected, { emitEvent: false });
  }

  private resetPermissionsSelection(): void {
    this.modulesData.forEach(module => {
      const mainCtrl = this.getMainModuleControl(module.id);
      mainCtrl.setValue(false);
      module.childModules?.forEach(child => {
        const childCtrl = this.getChildModuleControl(module.id, child.id);
        childCtrl.setValue(false);
      });
    });
    this.selectAllModulesIndeterminate.set(false);
    this.selectAllModulesControl.setValue(false, { emitEvent: false });
  }

  private getSelectedPermissions(): Array<{ moduleId: string; moduleName: string; childId?: string; childName?: string }> {
    const selections: Array<{ moduleId: string; moduleName: string; childId?: string; childName?: string }> = [];
    this.modulesData.forEach(module => {
      const mainSelected = this.getMainModuleControl(module.id).value === true;
      if (mainSelected) {
        selections.push({ moduleId: module.id, moduleName: module.name });
      }
      module.childModules?.forEach(child => {
        const childSelected = this.getChildModuleControl(module.id, child.id).value === true;
        if (childSelected) {
          selections.push({ moduleId: module.id, moduleName: module.name, childId: child.id, childName: child.name });
        }
      });
    });
    return selections;
  }
  
  private getCurrentSeoAccess(): { keywordResearch: boolean; contentCreation: boolean; linkBuilding: boolean; analytics: string[] } {
    let keywordResearchAccess = false;
    let contentCreationAccess = false;
    let linkBuildingAccess = false;
    const selectedAnalyticsIds: string[] = [];
     
    const seoServicesModule = this.modulesData.find(m => m.id === 'seo_services');
    if (seoServicesModule && seoServicesModule.childModules) {
      const keywordControl = this.getChildModuleControl('seo_services', 'keyword_research');
      const contentControl = this.getChildModuleControl('seo_services', 'content_creation');
      const linkControl = this.getChildModuleControl('seo_services', 'link_building');
      keywordResearchAccess = keywordControl.value === true;
      contentCreationAccess = contentControl.value === true;
      linkBuildingAccess = linkControl.value === true;
    }
    
    const analyticsModule = this.modulesData.find(m => m.id === 'Analytics & Reporting');
    if (analyticsModule && analyticsModule.childModules) {
      analyticsModule.childModules.forEach((analytics: any) => {
        const control = this.getChildModuleControl('Analytics & Reporting', analytics.id);
        if (control.value === true) {
          selectedAnalyticsIds.push(analytics.id);
        }
      });
    }
    
    return {
      keywordResearch: keywordResearchAccess,
      contentCreation: contentCreationAccess,
      linkBuilding: linkBuildingAccess,
      analytics: selectedAnalyticsIds
    };
  }

  public getPermissionsLabelForMember(member: any): string {
    const perms: Array<{ moduleId: string; moduleName: string; childId?: string; childName?: string }> = member?.permissions || [];
    if (!perms.length) {
      return 'No permissions selected';
    }
    const childNames = Array.from(new Set(perms
      .filter(p => !!p.childName)
      .map(p => p.childName as string)));
    const namesToShow = childNames.length
      ? childNames
      : Array.from(new Set(perms.map(p => p.moduleName)));
    return namesToShow.join(', ');
  }

  // Initialize modules with SEO-focused data
  private loadAllModulesForInvite(): void {
    this.modulesData = [
      {
        id: 'seo_services',
        name: 'SEO Services',
        childModules: [
          { id: 'keyword_research', name: 'Keyword Research' },
          { id: 'content_creation', name: 'Content Creation' },
          { id: 'link_building', name: 'Link Building' },
          { id: 'on_page_seo', name: 'On-Page SEO' },
          { id: 'technical_seo', name: 'Technical SEO' },
        ],
      },
      {
        id: 'Analytics & Reporting',
        name: 'Analytics & Reporting',
        childModules: [
          { id: 'google_analytics', name: 'Google Analytics' },
          { id: 'search_console', name: 'Search Console' },
          { id: 'rank_tracking', name: 'Rank Tracking' },
          { id: 'backlink_analysis', name: 'Backlink Analysis' },
        ],
      },
    ];

    this.moduleVisibilityMap.clear();
    this.modulesData.forEach(m => this.moduleVisibilityMap.set(m.id, false));
    this.initializeModuleControls();
    this.setupChildModuleListeners();
    this.updateSelectAllState();
  }

  protected getFilteredRoleList(): any[] {
    return this.roleList;
  }

  protected onRoleSelectionChange(selectedRole: any): void {
    this.selectedRole = selectedRole;
    this.teamMembers.controls.forEach((memberForm, index) => {
      memberForm.patchValue({
        role: selectedRole
      });
    });
  }

  protected isRoleSelected(role: any): boolean {
    const currentRole = this.teamMembersForm.get('role')?.value;
    return currentRole && currentRole.id === role.id;
  }

  private getProjectIdFromLocalStorage(): string {
    const projectContext = localStorage.getItem('projectContext');
    if (projectContext) {
      try {
        const projectData = JSON.parse(projectContext);
        if (projectData.projectId) {
          return projectData.projectId;
        }
      } catch (e) {}
    }

    const projectId1 = localStorage.getItem('project_id');
    if (projectId1) {
      return projectId1;
    }

    const projectId2 = localStorage.getItem('projectId');
    if (projectId2) {
      return projectId2;
    }

    return "";
  }

  protected hasExistingProjectId(): boolean {
    const projectId = this.getProjectIdFromLocalStorage();
    return !!projectId && projectId.trim() !== '';
  }

  protected shouldShowProjectList(): boolean {
    const filteredRoles = this.getFilteredRoleList();
    return filteredRoles.length > 0;
  }

  protected onProjectSelectionChange(): void {
    // Project selection change handler
  }

  protected onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.onSubmit();
    }
  }
}


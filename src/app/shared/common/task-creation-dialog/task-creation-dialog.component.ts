import { Component, Inject, ChangeDetectionStrategy, ChangeDetectorRef, HostListener, ElementRef } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { POLYMORPHEUS_CONTEXT } from '@taiga-ui/polymorpheus';
import { TuiDialogContext, TuiButton, TuiDataList, TuiDropdown, TuiError, TuiGroup, TuiIcon, TuiLabel, TuiSelectLike, TuiTextfield, TuiTitle } from '@taiga-ui/core';
import { TuiTabs, TuiBlock, TuiCheckbox, TuiChevron, TuiDataListWrapper, TuiFieldErrorPipe, TuiFilterByInputPipe, TuiHideSelectedPipe, TuiInputChip, TuiInputNumber, TuiMultiSelect, TuiPassword, TuiRadio, TuiSelect, TuiTooltip, TuiChip, TuiCalendarRange } from '@taiga-ui/kit';
import { TuiForm, TuiHeader } from '@taiga-ui/layout';
import { TuiInputDateModule, TuiInputModule, TuiInputPhoneModule, TuiInputSliderModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';
import { TuiCurrency, TuiCurrencyPipe } from '@taiga-ui/addon-commerce';
import { TuiDay, TuiDayRange, TuiTime } from '@taiga-ui/cdk';

export interface TaskData {
  project?: string;
  taskType?: string;
  taskName?: string;
  description?: string;
  status?: string;
  assignee?: string;
  dueDate?: Date;
  priority?: string;
  tags?: string[];
}

class User {
  constructor(
    protected readonly firstName: string,
    protected readonly lastName: string,
  ) {}

  toString(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

@Component({
  selector: 'app-task-creation-dialog',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TuiBlock,
    TuiButton,
    TuiCheckbox,
    TuiChevron,
    TuiCurrencyPipe,
    TuiDataList,
    TuiDataListWrapper,
    TuiDropdown,
    TuiError,
    TuiFieldErrorPipe,
    TuiFilterByInputPipe,
    TuiForm,
    TuiGroup,
    TuiHeader,
    TuiHideSelectedPipe,
    TuiIcon,
    TuiInputChip,
    TuiInputDateModule,
    TuiInputModule,
    TuiInputNumber,
    TuiInputPhoneModule,
    TuiInputSliderModule,
    TuiLabel,
    TuiMultiSelect,
    TuiPassword,
    TuiRadio,
    TuiSelect,
    TuiSelectLike,
    TuiTabs,
    TuiTextfield,
    TuiTextfieldControllerModule,
    TuiTitle,
    TuiTooltip,
    TuiChip,
    TuiCalendarRange,
  ],
  templateUrl: './task-creation-dialog.component.html',
  styleUrls: ['./task-creation-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskCreationDialogComponent {
  protected activeItemIndex = 0;
  
  protected readonly items = [
    'Task',
    'Doc',
    'Reminder',
    'Whiteboard',
    'Dashboard',
  ];

  protected readonly allProjects = [
    { name: 'Recent', projects: ['Project 1', 'Project 2', 'Project 3'] },
    { name: 'Spaces', projects: ['Project 4', 'Project 5', 'Project 6'] },
  ];
  protected readonly allTasks =  ['Text', 'Image', 'Video', 'Audio', 'Document', 'Link', 'Other'];
  protected readonly tasks = this.allTasks;
  protected projectSearchQuery = '';

  protected persons = [new User('Roman', 'Sedov'), new User('Alex', 'Inkin')];
  
  protected statusSearchQuery = '';
  protected selectedStatus = 'TO DO';
  protected isStatusDropdownOpen = false;
  
  protected assigneeSearchQuery = '';
  protected selectedAssignee: { name: string; initials: string; email: string; isOnline: boolean } | null = { name: 'Me', initials: 'RK', email: '', isOnline: true };
  protected isAssigneeDropdownOpen = false;
  
  protected isDueDateDropdownOpen = false;
  protected selectedDateRange: TuiDayRange | null = null;
  protected selectedDateRangeLabel = 'For all the time';
  
  protected isPriorityDropdownOpen = false;
  protected selectedPriority: { label: string; color: string; icon: string } | null = null;
  
  protected readonly dateRanges = [
    { label: 'For all the time', value: null },
    { label: 'Today', getValue: () => {
      const today = TuiDay.currentLocal();
      return new TuiDayRange(today, today);
    }},
    { label: 'Yesterday', getValue: () => {
      const yesterday = TuiDay.currentLocal().append({ day: -1 });
      return new TuiDayRange(yesterday, yesterday);
    }},
    { label: 'Current week', getValue: () => {
      const today = TuiDay.currentLocal();
      const startOfWeek = today.append({ day: -today.dayOfWeek() });
      return new TuiDayRange(startOfWeek, today);
    }},
    { label: 'Current month', getValue: () => {
      const today = TuiDay.currentLocal();
      const startOfMonth = today.append({ day: -(today.day - 1) });
      return new TuiDayRange(startOfMonth, today);
    }},
    { label: 'Previous month', getValue: () => {
      const today = TuiDay.currentLocal();
      const prevMonth = today.append({ month: -1 });
      const startOfPrevMonth = prevMonth.append({ day: -(prevMonth.day - 1) });
      const endOfPrevMonth = startOfPrevMonth.append({ month: 1, day: -1 });
      return new TuiDayRange(startOfPrevMonth, endOfPrevMonth);
    }},
    { label: 'Other date...', value: 'custom' },
  ];
  
  protected readonly assignees = [
    { name: 'Me', initials: 'RK', email: 'me@example.com', isOnline: true },
    { name: 'John Doe', initials: 'JD', email: 'john@example.com', isOnline: true },
    { name: 'Jane Smith', initials: 'JS', email: 'jane@example.com', isOnline: false },
    { name: 'Bob Wilson', initials: 'BW', email: 'bob@example.com', isOnline: true },
  ];
  
  protected readonly statusCategories = [
    {
      name: 'Not started',
      statuses: ['TO DO']
    },
    {
      name: 'Active',
      statuses: ['IN PROGRESS']
    },
    {
      name: 'Complete',
      statuses: ['COMPLETE']
    }
  ];

  protected readonly priorities = [
    { label: 'Urgent', color: '#ff3b30', icon: '@tui.flag' },
    { label: 'High', color: '#ff9500', icon: '@tui.flag' },
    { label: 'Normal', color: '#007aff', icon: '@tui.flag' },
    { label: 'Low', color: '#8e8e93', icon: '@tui.flag' },
  ];

  protected get filteredProjects(): Array<{ name: string; projects: string[] }> {
    if (!this.projectSearchQuery.trim()) {
      return this.allProjects;
    }
    const query = this.projectSearchQuery.toLowerCase().trim();
    return this.allProjects.map(group => ({
      name: group.name,
      projects: group.projects.filter(project => 
        project.toLowerCase().includes(query)
      )
    })).filter(group => group.projects.length > 0);
  }

  protected get hasProjects(): boolean {
    return this.filteredProjects.some(group => group.projects.length > 0);
  }

  protected getAllProjectsFlat(): string[] {
    return this.allProjects.flatMap(group => group.projects);
  }

  protected getFilteredProjectsFlat(): string[] {
    return this.filteredProjects.flatMap(group => group.projects);
  }

  protected get projectsList(): string[] {
    return this.allProjects.flatMap(group => group.projects);
  }

  protected get prioritiesList(): string[] {
    return this.priorities.map(p => p.label);
  }

  protected get repeatEveryList(): string[] {
    return ['Week', '2 Weeks', '1 Month', '2 Months', '3 Months', '6 Months', '1 Year', 'Custom'];
  }

  protected get repeatUnitList(): string[] {
    return ['Day(s)', 'Week(s)', 'Month(s)', 'Year(s)'];
  }

  protected get isCustomRepeat(): boolean {
    return this.taskCreateForm.get('repeatEveryValue')?.value === 'Custom';
  }

  protected get assigneesList(): string[] {
    return this.assignees.map(a => a.name);
  }

  protected get managersList(): string[] {
    // Using the same list as assignees, can be customized later
    return this.assignees.map(a => a.name);
  }

  protected get taskTypeList(): string[] {
    return ['Text', 'Image', 'Video', 'Audio', 'Document', 'Link', 'Other'];
  }

  // Properties for object multi-select - Task Type
  protected _objects: Array<{ name: string }> = [];
  protected get objects(): Array<{ name: string }> {
    return this._objects;
  }
  protected set objects(value: Array<{ name: string }>) {
    this._objects = value;
    const taskTypeNames = value.map(obj => obj.name);
    this.taskCreateForm.patchValue({ taskTypeValue: taskTypeNames }, { emitEvent: false });
    this.cdr.markForCheck();
  }
  protected readonly taskTypes: Array<{ name: string }> = this.allTasks.map(name => ({ name }));
  protected readonly objectStringify = (item: { name: string }): string => item.name;

  protected taskCreateForm = new FormGroup({
    projectValue: new FormControl(''),
    dateValue: new FormControl(new TuiDay(2017, 2, 15)),
    priorityValue: new FormControl(''),
    repeatEveryValue: new FormControl('Week'),
    repeatCustomNumber: new FormControl(1),
    repeatCustomUnit: new FormControl('Day(s)'),
    totalCyclesValue: new FormControl(0),
    assigneesValue: new FormControl(''),
    managersValue: new FormControl(''),
    taskTypeValue: new FormControl<string[]>([]),
    nameValue: new FormControl('', Validators.required),
    textValue: new FormControl('', Validators.required),
    passwordValue: new FormControl('', Validators.required),
    phoneValue: new FormControl('', Validators.required),
    moneyValue: new FormControl('100', Validators.required),
    periodValue: new FormControl(new TuiDay(2017, 2, 15), Validators.required),
    timeValue: new FormControl(new TuiTime(12, 30), Validators.required),
    personValue: new FormControl(this.persons[0]),
    quantityValue: new FormControl(50_000),
    radioValue: new FormControl('with-commission'),
    accountWherefrom: new FormControl(null),
    accountWhere: new FormControl(null),
    checkboxValue: new FormControl(false),
    osnoValue: new FormControl(true),
    usnValue: new FormControl(false),
    eshnValue: new FormControl(false),
    envdValue: new FormControl(false),
  });

  constructor(
    @Inject(POLYMORPHEUS_CONTEXT)
    private readonly context: TuiDialogContext<TaskData | null, TaskData | undefined>,
    private readonly cdr: ChangeDetectorRef,
    private readonly elementRef: ElementRef,
  ) {
    // Sync objects with form control
    this.taskCreateForm.get('taskTypeValue')?.valueChanges.subscribe(value => {
      if (value && Array.isArray(value)) {
        // Convert string array to object array
        this._objects = value.map(name => ({ name }));
        this.cdr.markForCheck();
      }
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.isStatusDropdownOpen) {
      const clickedInside = this.elementRef.nativeElement.contains(event.target);
      if (!clickedInside) {
        this.isStatusDropdownOpen = false;
        this.cdr.markForCheck();
      }
    }
    if (this.isAssigneeDropdownOpen) {
      const clickedInside = this.elementRef.nativeElement.contains(event.target);
      if (!clickedInside) {
        this.isAssigneeDropdownOpen = false;
        this.cdr.markForCheck();
      }
    }
    if (this.isDueDateDropdownOpen) {
      const clickedInside = this.elementRef.nativeElement.contains(event.target);
      if (!clickedInside) {
        this.isDueDateDropdownOpen = false;
        this.cdr.markForCheck();
      }
    }
    if (this.isPriorityDropdownOpen) {
      const clickedInside = this.elementRef.nativeElement.contains(event.target);
      if (!clickedInside) {
        this.isPriorityDropdownOpen = false;
        this.cdr.markForCheck();
      }
    }
  }

  close(): void {
    this.context.completeWith(null);
  }

  protected selectMoreItem(index: number): void {
    this.activeItemIndex = index;
  }

  protected onProjectSearchChange(query: string): void {
    this.projectSearchQuery = query;
    this.cdr.markForCheck();
  }

  protected get filteredStatusCategories(): Array<{ name: string; statuses: string[] }> {
    if (!this.statusSearchQuery.trim()) {
      return this.statusCategories;
    }
    const query = this.statusSearchQuery.toLowerCase().trim();
    return this.statusCategories.map(category => ({
      name: category.name,
      statuses: category.statuses.filter(status => 
        status.toLowerCase().includes(query) || category.name.toLowerCase().includes(query)
      )
    })).filter(category => category.statuses.length > 0);
  }

  protected onStatusSearchChange(query: string): void {
    this.statusSearchQuery = query;
    this.cdr.markForCheck();
  }

  protected selectStatus(status: string): void {
    this.selectedStatus = status;
    this.isStatusDropdownOpen = false;
    this.cdr.markForCheck();
  }

  protected toggleStatusDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isStatusDropdownOpen = !this.isStatusDropdownOpen;
    this.cdr.markForCheck();
  }

  protected get filteredAssignees(): Array<{ name: string; initials: string; email: string; isOnline: boolean }> {
    if (!this.assigneeSearchQuery.trim()) {
      return this.assignees;
    }
    const query = this.assigneeSearchQuery.toLowerCase().trim();
    return this.assignees.filter(assignee => 
      assignee.name.toLowerCase().includes(query) || 
      assignee.email.toLowerCase().includes(query) ||
      assignee.initials.toLowerCase().includes(query)
    );
  }

  protected onAssigneeSearchChange(query: string): void {
    this.assigneeSearchQuery = query;
    this.cdr.markForCheck();
  }

  protected selectAssignee(assignee: { name: string; initials: string; email: string; isOnline: boolean }): void {
    this.selectedAssignee = assignee;
    this.isAssigneeDropdownOpen = false;
    this.cdr.markForCheck();
  }

  protected toggleAssigneeDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isAssigneeDropdownOpen = !this.isAssigneeDropdownOpen;
    this.cdr.markForCheck();
  }

  protected toggleDueDateDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isDueDateDropdownOpen = !this.isDueDateDropdownOpen;
    this.cdr.markForCheck();
  }

  protected selectDateRange(range: any): void {
    if (range.value === 'custom') {
      // Keep dropdown open for custom date selection via calendar
      return;
    }
    if (range.value === null) {
      this.selectedDateRange = null;
      this.selectedDateRangeLabel = 'For all the time';
      this.isDueDateDropdownOpen = false;
    } else if (range.getValue) {
      this.selectedDateRange = range.getValue();
      this.selectedDateRangeLabel = range.label;
      this.isDueDateDropdownOpen = false;
    }
    this.cdr.markForCheck();
  }

  protected onDateRangeChange(range: TuiDayRange | null): void {
    this.selectedDateRange = range;
    if (range) {
      // Format the date range nicely
      const from = range.from.toString();
      const to = range.to.toString();
      if (from === to) {
        this.selectedDateRangeLabel = from;
      } else {
        this.selectedDateRangeLabel = `${from} - ${to}`;
      }
      // Check if it matches any preset
      const matchingPreset = this.dateRanges.find(r => {
        if (r.getValue && r.value !== 'custom') {
          const presetRange = r.getValue();
          return presetRange && presetRange.from.daySame(range.from) && presetRange.to.daySame(range.to);
        }
        return false;
      });
      if (matchingPreset) {
        this.selectedDateRangeLabel = matchingPreset.label;
      }
    } else {
      this.selectedDateRangeLabel = 'For all the time';
    }
    this.cdr.markForCheck();
  }

  protected togglePriorityDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.isPriorityDropdownOpen = !this.isPriorityDropdownOpen;
    this.cdr.markForCheck();
  }

  protected selectPriority(priority: { label: string; color: string; icon: string }): void {
    this.selectedPriority = priority;
    this.isPriorityDropdownOpen = false;
    this.cdr.markForCheck();
  }

  protected clearPriority(): void {
    this.selectedPriority = null;
    this.isPriorityDropdownOpen = false;
    this.cdr.markForCheck();
  }

}

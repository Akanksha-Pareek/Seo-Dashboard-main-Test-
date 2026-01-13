import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { tuiCountFilledControls } from '@taiga-ui/cdk';
import { map } from 'rxjs';
import { TuiButton, TuiTextfield, TuiLabel } from '@taiga-ui/core';
import { TuiChevron, TuiDataListWrapper, TuiSelect, TuiInputDate } from '@taiga-ui/kit';
import { TuiInputDateModule } from '@taiga-ui/legacy';

@Component({
  selector: 'app-table-filters',
  standalone: true,
  imports: [
    CommonModule,
    NgFor,
    ReactiveFormsModule,
    TuiTextfield,
    TuiButton,
    TuiChevron,
    TuiDataListWrapper,
    TuiLabel,
    TuiSelect,
    TuiInputDate,
    TuiInputDateModule,
  ],
  templateUrl: './table-filters.component.html',
  styleUrls: ['./table-filters.component.scss']
})
export class TableFiltersComponent {
  @Input() statusOptions?: readonly string[] = [];
  @Input() planTypeOptions?: readonly string[] = [];
  @Input() showDatePicker: boolean = true;

  @Output() filterChange = new EventEmitter<any>();
  @Output() apply = new EventEmitter<void>();

  filterForm = new FormGroup({
    search: new FormControl(''),
    status: new FormControl(''),
    planType: new FormControl(''),
    date: new FormControl(null),
  });

  protected readonly count = toSignal(
    this.filterForm.valueChanges.pipe(map(() => tuiCountFilledControls(this.filterForm))),
    { initialValue: 0 }
  );

  constructor() {
    // Emit filter changes on value change
    this.filterForm.valueChanges.subscribe(() => {
      this.filterChange.emit(this.filterForm.value);
    });
  }

  applyFilters(): void {
    this.apply.emit();
    this.filterChange.emit(this.filterForm.value);
  }

  resetFilters(): void {
    this.filterForm.reset({
      search: '',
      status: '',
      planType: '',
      date: null,
    });
  }

  getFilterValues(): any {
    return this.filterForm.value;
  }
}


import { Component, Input, Output, EventEmitter, TemplateRef, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TuiTable, TuiTableControl, TuiTablePagination } from '@taiga-ui/addon-table';
import { TuiIcon, TuiButton, TuiTextfield, TuiTitle, TuiDropdown, TuiDataList, TuiLink, TuiLabel } from '@taiga-ui/core';
import { TuiBadge, TuiAvatar, TuiStatus, TuiDataListDropdownManager, TuiCheckbox, TuiChip, TuiFilter, TuiSegmented, TuiSwitch, TuiChevron, TuiDataListWrapper } from '@taiga-ui/kit';
import { TuiCardLarge, TuiCell } from '@taiga-ui/layout';
import { CustomDatePipe } from '../custom-date.pipe';
import { TableFiltersComponent } from '../table-filters/table-filters.component';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  type?: 'text' | 'badge' | 'status' | 'chip' | 'avatar' | 'date' | 'number' | 'custom';
  width?: string;
  dateFormat?: 'dateOnly' | 'full';
  badgeAppearance?: 'positive' | 'negative' | 'warning' | 'info' | 'neutral' | 'accent' | 'primary' | 'secondary';
  dropdown?: {
    items: Array<{ label: string; action: () => void }>;
  };
}

export interface TableAction {
  label: string;
  icon?: string;
  action: (row: any) => void;
  appearance?: 'primary' | 'secondary' | 'destructive';
}

@Component({
  selector: 'app-table-data',
  standalone: true,
  imports: [
    CommonModule,
    NgFor,
    FormsModule,
    ...TuiTable,
    TuiTableControl,
    TuiTablePagination,
    TuiCell,
    TuiIcon,
    TuiButton,
    TuiTextfield,
    TuiBadge,
    TuiAvatar,
    TuiStatus,
    TuiChip,
    TuiTitle,
    TuiCardLarge,
    TuiDropdown,
    TuiDataList,
    TuiDataListDropdownManager,
    TuiCheckbox,
    TableFiltersComponent,
    CustomDatePipe
  ],
  templateUrl: './table-data.component.html',
  styleUrls: ['./table-data.component.scss']
})
export class TableDataComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() actions: TableAction[] = [];
  @Input() searchable: boolean = true;
  @Input() pagination: boolean = true;
  @Input() pageSize: number = 10;
  @Input() title: string = '';
  @Input() showHeader: boolean = true;
  @Input() customCellTemplate?: TemplateRef<any>;
  @Input() size: 's' | 'm' | 'l' = 's';
  @Input() showCheckboxes: boolean = true;
  @Input() showRowNumbers: boolean = true;
  @Input() contextMenuActions: TableAction[] = [];
  @Input() showViewButton: boolean = true;
  @Input() statusOptions?: readonly string[] = [];
  @Input() planTypeOptions?: readonly string[] = [];
  @Input() showFilters: boolean = true;
  @Input() showDatePicker: boolean = true;

  @Output() rowClick = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<{ column: string; direction: 'asc' | 'desc' }>();
  @Output() filterChange = new EventEmitter<any>();
  @Output() download = new EventEmitter<void>();

  currentFilterValues: any = {
    search: '',
    select: '',
    switch: false,
    filter: [],
    segmented: null,
  };

  currentPage: number = 0; // Taiga UI uses 0-based indexing
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';
  selected: any[] = [];

  @ViewChildren('dropdownTemplate') dropdownTemplates!: QueryList<TemplateRef<any>>;

  getDropdownTemplate(index: number): TemplateRef<any> | null {
    const templates = this.dropdownTemplates?.toArray() || [];
    return templates[index] || null;
  }


  get filteredData(): any[] {
    let result = [...this.data];

    // Apply search filter
    const searchTerm = this.currentFilterValues.search || '';
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(row =>
        this.columns.some(col => {
          const value = row[col.key];
          return value && value.toString().toLowerCase().includes(term);
        })
      );
    }

    // Apply filter options
    const filterValues = this.currentFilterValues.filter || [];
    if (filterValues.length > 0) {
      // Custom filter logic can be added here based on filterOptions
    }

    // Apply segmented filter
    const segmentedValue = this.currentFilterValues.segmented;
    if (segmentedValue !== null && segmentedValue !== undefined) {
      // Custom segmented filter logic can be added here
    }

    // Apply switch filter
    const switchValue = this.currentFilterValues.switch;
    if (switchValue) {
      // Custom switch filter logic can be added here (e.g., "Assigned to me")
    }

    // Apply sorting
    if (this.sortColumn) {
      result.sort((a, b) => {
        const aVal = a[this.sortColumn];
        const bVal = b[this.sortColumn];
        
        if (aVal === null || aVal === undefined) return 1;
        if (bVal === null || bVal === undefined) return -1;

        const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        return this.sortDirection === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }

  get paginatedData(): any[] {
    if (!this.pagination) {
      return this.filteredData;
    }

    const start = this.currentPage * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredData.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredData.length / this.pageSize);
  }

  get hasData(): boolean {
    return this.data.length > 0;
  }

  onSort(column: TableColumn, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    if (!column.sortable) return;

    if (this.sortColumn === column.key) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column.key;
      this.sortDirection = 'asc';
    }

    this.sortChange.emit({ column: this.sortColumn, direction: this.sortDirection });
  }


  onRowClick(row: any): void {
    this.rowClick.emit(row);
  }

  onActionClick(action: TableAction, row: any, event: Event): void {
    event.stopPropagation();
    action.action(row);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  getCellValue(row: any, column: TableColumn): any {
    return row[column.key];
  }

  getSortIcon(column: TableColumn): string {
    if (this.sortColumn !== column.key) {
      return '@tui.chevrons-up-down';
    }
    return this.sortDirection === 'asc' ? '@tui.chevron-up' : '@tui.chevron-down';
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(this.totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  // Expose Math to template
  Math = Math;

  getRowNumber(index: number): number {
    return this.currentPage * this.pageSize + index + 1;
  }

  onPaginationChange(event: { page: number; size: number }): void {
    this.currentPage = event.page;
    this.pageSize = event.size;
  }

  onFilterChange(filterValues: any): void {
    this.currentFilterValues = filterValues;
    this.currentPage = 0;
    this.filterChange.emit(filterValues);
  }

  onDownload(): void {
    this.download.emit();
  }

  openContextMenuRow: any = null;

  toggleContextMenu(row: any, event: Event): void {
    event.stopPropagation();
    this.openContextMenuRow = this.openContextMenuRow === row ? null : row;
  }

  closeContextMenu(): void {
    this.openContextMenuRow = null;
  }

  onContextMenuAction(action: TableAction, row: any, event: Event): void {
    event.stopPropagation();
    action.action(row);
    this.closeContextMenu();
  }

  getStatusAppearance(status: string): 'positive' | 'negative' | 'warning' | 'info' | 'neutral' {
    const statusLower = (status || '').toLowerCase();
    if (statusLower.includes('active') || statusLower.includes('success') || statusLower.includes('completed')) {
      return 'positive';
    }
    if (statusLower.includes('inactive') || statusLower.includes('suspended') || statusLower.includes('error') || statusLower.includes('failed')) {
      return 'negative';
    }
    if (statusLower.includes('pending') || statusLower.includes('warning') || statusLower.includes('on hold')) {
      return 'warning';
    }
    if (statusLower.includes('on leave') || statusLower.includes('info')) {
      return 'info';
    }
    return 'neutral';
  }

  getStatusCssVariable(status: string): string {
    const statusLower = (status || '').toLowerCase();
    if (statusLower.includes('active') || statusLower.includes('success') || statusLower.includes('completed')) {
      return 'var(--tui-status-positive)';
    }
    if (statusLower.includes('inactive') || statusLower.includes('suspended') || statusLower.includes('error') || statusLower.includes('failed')) {
      return 'var(--tui-status-negative)';
    }
    if (statusLower.includes('pending') || statusLower.includes('warning') || statusLower.includes('on hold')) {
      return 'var(--tui-status-warning)';
    }
    if (statusLower.includes('on leave') || statusLower.includes('info') || statusLower.includes('planning')) {
      return 'var(--tui-status-info)';
    }
    return 'var(--tui-status-neutral)';
  }

  getBadgeAppearance(column: TableColumn): string {
    return column.badgeAppearance || '';
  }

  getChipAppearance(value: string): 'primary' | 'accent' | 'positive' | 'negative' | 'warning' | 'info' | 'outline' | 'floating' | '' {
    const valueLower = (value || '').toLowerCase();
    
    // Project Type colors
    if (valueLower.includes('website')) {
      return 'primary'; // Primary color for Website
    }
    if (valueLower.includes('seo')) {
      return 'accent'; // Accent color for SEO
    }
    
    // Priority-based colors
    if (valueLower.includes('critical') || valueLower.includes('urgent')) {
      return 'negative'; // Red color for critical/urgent
    }
    if (valueLower.includes('high')) {
      return 'warning'; // Orange/yellow color for high priority
    }
    if (valueLower.includes('medium') || valueLower.includes('normal')) {
      return 'info'; // Blue color for medium/normal priority
    }
    if (valueLower.includes('low')) {
      return 'positive'; // Green color for low priority
    }
    
    // Role-based colors - using valid Taiga UI chip appearances
    if (valueLower.includes('admin')) {
      return 'accent'; // Pink/mauve color
    }
    if (valueLower.includes('manager')) {
      return 'primary'; // Primary color
    }
    if (valueLower.includes('developer')) {
      return 'info'; // Info color
    }
    if (valueLower.includes('designer')) {
      return 'positive'; // Positive/green color
    }
    
    // Default to empty string (neutral/default appearance) if no match
    return '';
  }
}


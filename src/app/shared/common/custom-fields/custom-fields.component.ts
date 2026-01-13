import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TuiButton, TuiTextfield } from '@taiga-ui/core';
import { TaskData } from '../task-creation-dialog/task-creation-dialog.component';

@Component({
  selector: 'app-custom-fields',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TuiButton,
    TuiTextfield
  ],
  templateUrl: './custom-fields.component.html',
  styleUrls: ['./custom-fields.component.scss']
})
export class CustomFieldsComponent {
  @Input() taskData: TaskData = {};
  @Output() taskDataChange = new EventEmitter<Partial<TaskData>>();

  customFields: Array<{ id: number; name: string; value: string; type: string }> = [];
  showCreateField = false;
  newFieldName = '';
  newFieldType = 'text';

  createCustomField(): void {
    if (this.newFieldName.trim()) {
      const newField = {
        id: Date.now(),
        name: this.newFieldName,
        value: '',
        type: this.newFieldType
      };
      this.customFields.push(newField);
      this.newFieldName = '';
      this.showCreateField = false;
    }
  }

  updateCustomFieldValue(fieldId: number, value: string): void {
    const field = this.customFields.find(f => f.id === fieldId);
    if (field) {
      field.value = value;
    }
  }

  removeCustomField(fieldId: number): void {
    this.customFields = this.customFields.filter(f => f.id !== fieldId);
  }
}

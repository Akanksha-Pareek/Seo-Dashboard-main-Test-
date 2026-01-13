import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TuiIcon, TuiButton, TuiTextfield } from '@taiga-ui/core';
import { TuiSwitch } from '@taiga-ui/kit';
import { TuiTitle } from '@taiga-ui/core';
import { TuiCardLarge } from '@taiga-ui/layout';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, TuiIcon, TuiButton, TuiTextfield, TuiSwitch, TuiCardLarge, TuiTitle],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  settings = {
    notifications: true,
    emailUpdates: true,
    darkMode: true,
    autoSave: true
  };

  user = {
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin'
  };

  saveSettings() {
    console.log('Settings saved', this.settings);
  }
}


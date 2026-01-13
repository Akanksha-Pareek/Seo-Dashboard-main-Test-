import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TuiIcon, TuiButton, TuiTextfield } from '@taiga-ui/core';
import { TuiBadge, TuiAvatar } from '@taiga-ui/kit';
import { TuiTitle } from '@taiga-ui/core';
import { TuiCardLarge } from '@taiga-ui/layout';

@Component({
  selector: 'app-spaces',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, TuiIcon, TuiButton, TuiTextfield, TuiBadge, TuiAvatar, TuiCardLarge, TuiTitle],
  templateUrl: './spaces.component.html',
  styleUrls: ['./spaces.component.scss']
})
export class SpacesComponent {
  spaces = [
    { id: 1, name: 'Team Space', color: '#dd3333', members: 12, projects: 5, icon: '@tui.users' },
    { id: 2, name: 'Marketing', color: '#4caf50', members: 8, projects: 3, icon: '@tui.megaphone' },
    { id: 3, name: 'Development', color: '#2196f3', members: 15, projects: 8, icon: '@tui.code' },
    { id: 4, name: 'Design', color: '#ff9800', members: 6, projects: 4, icon: '@tui.palette' }
  ];

  showCreateModal = false;
  newSpace = { name: '', color: '#dd3333' };

  createSpace() {
    if (!this.newSpace.name) return;
    const space = {
      id: this.spaces.length + 1,
      ...this.newSpace,
      members: 0,
      projects: 0,
      icon: '@tui.folder'
    };
    this.spaces.push(space);
    this.newSpace = { name: '', color: '#dd3333' };
    this.showCreateModal = false;
  }
}


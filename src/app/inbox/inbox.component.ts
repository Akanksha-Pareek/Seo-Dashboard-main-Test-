import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiIcon, TuiButton } from '@taiga-ui/core';
import { TuiBadge, TuiAvatar } from '@taiga-ui/kit';
import { TuiTitle } from '@taiga-ui/core';
import { TuiCardLarge } from '@taiga-ui/layout';

@Component({
  selector: 'app-inbox',
  standalone: true,
  imports: [CommonModule, TuiIcon, TuiButton, TuiBadge, TuiAvatar, TuiCardLarge, TuiTitle],
  templateUrl: './inbox.component.html',
  styleUrls: ['./inbox.component.scss']
})
export class InboxComponent {
  messages = [
    { id: 1, from: 'John Doe', subject: 'Task assigned to you', preview: 'You have been assigned a new task...', time: '2h ago', unread: true, avatar: 'JD' },
    { id: 2, from: 'Jane Smith', subject: 'Project update', preview: 'The project status has been updated...', time: '5h ago', unread: true, avatar: 'JS' },
    { id: 3, from: 'Mike Johnson', subject: 'Code review request', preview: 'Please review the latest changes...', time: '1d ago', unread: false, avatar: 'MJ' },
    { id: 4, from: 'Sarah Williams', subject: 'Meeting reminder', preview: 'Don\'t forget about the meeting...', time: '2d ago', unread: false, avatar: 'SW' }
  ];

  unreadCount = this.messages.filter(m => m.unread).length;
}


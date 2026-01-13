import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiIcon, TuiButton } from '@taiga-ui/core';
import { TuiBadge, TuiAvatar } from '@taiga-ui/kit';
import { TuiTitle } from '@taiga-ui/core';
import { TuiCardLarge } from '@taiga-ui/layout';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, TuiIcon, TuiButton, TuiBadge, TuiAvatar, TuiCardLarge, TuiTitle],
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss']
})
export class TimelineComponent {
  tasks = [
    { id: 1, name: 'Design homepage', startDate: '2024-12-10', endDate: '2024-12-15', assignee: 'John', progress: 60 },
    { id: 2, name: 'Write blog post', startDate: '2024-12-12', endDate: '2024-12-18', assignee: 'Jane', progress: 30 },
    { id: 3, name: 'Review code', startDate: '2024-12-08', endDate: '2024-12-13', assignee: 'Mike', progress: 100 }
  ];

  weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
}


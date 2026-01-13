import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input-heading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="input-heading">
      <h5>{{ heading }}</h5>
    </div>
  `,
  styles: [`
   
    .input-heading h5 {
    font-size: var(--tui-font-text-ui-s);
    font-weight: 600;
    margin: 0;
    text-transform: uppercase;
    color: rgba(27, 31, 59, 0.4);
    }
  `]
})
export class InputHeading {
  @Input() heading: string = '';
}

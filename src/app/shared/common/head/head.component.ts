/**
 * Head Component
 * 
 * This component provides a reusable header section for pages with title and subtitle.
 * It's designed to be flexible and can be used across different pages in the application.
 * 
 * Key Features:
 * - Configurable title and subtitle
 * - Clean and minimal design
 * - Responsive layout
 * - Taiga UI integration
 * 
 * @author Your Name
 * @version 1.0.0
 */

import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {TuiTitle} from '@taiga-ui/core';

@Component({
    selector: 'app-head',
    standalone: true,
    imports: [TuiTitle],
    templateUrl: './head.component.html',
    styleUrls: ['./head.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeadComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
}


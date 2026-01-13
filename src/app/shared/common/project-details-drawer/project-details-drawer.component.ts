import {
    ChangeDetectionStrategy,
    Component,
    signal,
    ChangeDetectorRef,
    inject,
} from '@angular/core';
import {
    CommonModule,
    NgIf,
} from '@angular/common';
import {
    TuiButton,
    TuiTitle,
    TuiIcon,
    TuiPopup,
} from '@taiga-ui/core';
import {
    TuiDrawer,
    TuiBadge,
    TuiStatus,
    TuiAvatar
} from '@taiga-ui/kit';
import {
    TuiHeader,
} from '@taiga-ui/layout';
import { CustomDatePipe } from '../custom-date.pipe';
import { InputHeading } from '../input-heading/input-heading.component';

export interface ProjectDetails {
    id?: number;
    name?: string;
    status?: string;
    manager?: string;
    teamSize?: number;
    progress?: number;
    startDate?: Date;
    endDate?: Date;
    budget?: number;
    description?: string;
    // SEO tab fields
    projectName?: string;
    projectUrl?: string;
    targetLocation?: string;
    websiteAdmin?: string;
    adminPassword?: string;
    loginLink?: string;
    gmailId?: string;
    gmailPassword?: string;
    googleSearchConsoleId?: string;
    consolePassword?: string;
    gaId?: string;
    gaPassword?: string;
    tagManagerId?: string;
    tagManagerPassword?: string;
    numberOfKeyword?: number;
    // Website tab fields
    websiteName?: string;
    websiteUrl?: string;
    hostingUsername?: string;
    projectType?: string;
    // Logo
    logo?: string | File;
}

@Component({
    standalone: true,
    selector: 'app-project-details-drawer',
    templateUrl: './project-details-drawer.component.html',
    styleUrls: ['./project-details-drawer.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        NgIf,
        TuiButton,
        TuiDrawer,
        TuiHeader,
        TuiTitle,
        TuiIcon,
        TuiPopup,
        TuiBadge,
        CustomDatePipe,
        InputHeading,
        TuiStatus,
        TuiAvatar
    ],
})
export class ProjectDetailsDrawerComponent {
    protected readonly open = signal(false);
    protected readonly projectData = signal<ProjectDetails | null>(null);

    constructor(private readonly cdr: ChangeDetectorRef) { }

    // Method to open drawer with project data
    public openDrawer(project: ProjectDetails): void {
        console.log('Opening drawer with project:', project);
        this.projectData.set(project);
        this.open.set(true);
        console.log('Open signal value:', this.open());
        this.cdr.detectChanges();
    }

    // Method to close drawer
    protected closeDrawer(): void {
        this.open.set(false);
        this.cdr.detectChanges();
    }

    protected getStatusAppearance(): 'positive' | 'negative' | 'warning' | 'info' | 'neutral' {
        const status = (this.projectData()?.status || '').toLowerCase();
        if (status.includes('completed') || status.includes('active')) {
            return 'positive';
        }
        if (status.includes('on hold')) {
            return 'warning';
        }
        if (status.includes('planning')) {
            return 'info';
        }
        return 'neutral';
    }

    protected formatCurrency(amount: number | undefined): string {
        if (!amount) return '$0';
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(amount);
    }

    protected getDefaultDescription(): string {
        return 'No description available for this project.';
    }

    protected isSeoProject(): boolean {
        const projectType = (this.projectData()?.projectType || '').toLowerCase();
        return projectType.includes('seo');
    }

    protected isWebsiteProject(): boolean {
        const projectType = (this.projectData()?.projectType || '').toLowerCase();
        return projectType.includes('website');
    }

    protected getLogoUrl(): string | null {
        const logo = this.projectData()?.logo;
        if (!logo) {
            return null;
        }
        
        // If it's a string (URL), return it directly
        if (typeof logo === 'string') {
            return logo;
        }
        
        // If it's a File, create object URL
        if (logo instanceof File) {
            return URL.createObjectURL(logo);
        }
        
        // If it's TuiFileLike with content, try to get URL
        if (logo && typeof logo === 'object' && 'content' in logo) {
            const content = (logo as any).content;
            if (content instanceof File) {
                return URL.createObjectURL(content);
            }
            if (typeof content === 'string') {
                return content;
            }
        }
        
        return null;
    }

    protected hasLogo(): boolean {
        return !!this.getLogoUrl();
    }
}

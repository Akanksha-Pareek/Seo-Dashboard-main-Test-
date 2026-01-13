import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideEventPlugins } from '@taiga-ui/event-plugins';
import { TUI_ASSETS_PATH, tuiIconResolverProvider, TuiDropdownService } from '@taiga-ui/core';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideEventPlugins(),
    provideAnimations(),
    provideRouter(routes),
    TuiDropdownService,
    {
      provide: TUI_ASSETS_PATH,
      useValue: '/assets/icons/'
    },
    tuiIconResolverProvider((icon) => {
      if (!icon) return '';
      
      // Handle @tui.icon-name format
      if (icon.startsWith('@tui.')) {
        const iconName = icon.replace('@tui.', '');
        return `/assets/icons/${iconName}.svg`;
      }
      
      // Fallback for old tuiIcon format
      if (icon.startsWith('tuiIcon')) {
        let iconName = icon.replace('tuiIcon', '');
        iconName = iconName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
        return `/assets/icons/${iconName}.svg`;
      }
      
      return icon;
    })
  ]
}).catch(err => console.error(err));

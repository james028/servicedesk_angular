import { Component, inject } from '@angular/core';

import { APP_CONFIG } from '../../config/app-config.token';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  private appConfig = inject(APP_CONFIG);

  appName = this.appConfig.appName;
}

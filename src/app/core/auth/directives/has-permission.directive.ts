import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthFacade } from '../services/auth.facade';

@Directive({
  selector: '[appHasPermission]',
})
export class HasPermissionDirective {
  appHasPermission = input.required<string>();
  private authFacade = inject(AuthFacade);
  private templateRef = inject(TemplateRef);
  private viewContainerRef = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      const permission = this.appHasPermission();
      const hasPermission = this.authFacade.hasPermission(permission);

      this.viewContainerRef.clear();

      if (hasPermission) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      }
    });
  }
}

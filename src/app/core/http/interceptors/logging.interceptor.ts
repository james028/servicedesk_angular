import { HttpInterceptorFn } from '@angular/common/http';

import { environment } from '../../../environments/environment.development';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.production) {
    console.log(`[HTTP] ${req.method} ${req.urlWithParams}`);
  }

  return next(req);
};

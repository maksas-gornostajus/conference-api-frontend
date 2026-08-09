import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionsService } from '../services/sessions.service';

export const sessionExistsGuard: CanActivateFn = async (route) => {
  const sessionsService = inject(SessionsService);
  const router = inject(Router);

  const notFoundPage = router.createUrlTree(['/not-found']);

  const urlParams = route.paramMap;
  const idFromUrl = urlParams.get('id');
  const id = Number(idFromUrl);

  const isValidId = Number.isInteger(id) && id > 0;
  if (!isValidId) {
    return notFoundPage;
  }

  const sessionExists = await sessionsService.sessionExists(id);
  if (!sessionExists) {
    return notFoundPage;
  }

  return true;
};

import { Routes } from '@angular/router';
import { sessionExistsGuard } from './sessions/session-exists-guard';
import { NotFoundPage } from './not-found/not-found-page';
import { SessionCreatePage } from './sessions/session-create-page/session-create-page';
import { SessionDetailPage } from './sessions/session-detail-page/session-detail-page';
import { SessionListPage } from './sessions/session-list-page/session-list-page';

export const routes: Routes = [
  { path: '', redirectTo: 'sessions', pathMatch: 'full' },
  { path: 'sessions', component: SessionListPage, title: 'Sessions' },
  { path: 'sessions/new', component: SessionCreatePage, title: 'New session' },
  {
    path: 'sessions/:id',
    component: SessionDetailPage,
    canActivate: [sessionExistsGuard],
    title: 'Session details',
  },
  { path: 'not-found', component: NotFoundPage, title: 'Page not found' },
  { path: '**', redirectTo: 'not-found' },
];

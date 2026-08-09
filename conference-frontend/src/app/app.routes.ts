import { Routes } from '@angular/router';
import { sessionExistsGuard } from './features/sessions/guards/session-exists.guard';
import { NotFoundPageComponent } from './features/not-found/not-found-page.component';
import { SessionCreatePageComponent } from './features/sessions/session-create-page/session-create-page.component';
import { SessionDetailPageComponent } from './features/sessions/session-detail-page/session-detail-page.component';
import { SessionListPageComponent } from './features/sessions/session-list-page/session-list-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'sessions', pathMatch: 'full' },
  { path: 'sessions', component: SessionListPageComponent, title: 'Sessions' },
  { path: 'sessions/new', component: SessionCreatePageComponent, title: 'New session' },
  {
    path: 'sessions/:id',
    component: SessionDetailPageComponent,
    canActivate: [sessionExistsGuard],
    title: 'Session details',
  },
  { path: 'not-found', component: NotFoundPageComponent, title: 'Page not found' },
  { path: '**', redirectTo: 'not-found' },
];

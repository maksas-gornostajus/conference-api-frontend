import { Component, inject } from '@angular/core';
import { SessionDraftService } from './core/services/session-draft.service';
import { SessionsService } from './core/services/sessions.service';
import { SessionFormComponent } from './features/sessions/session-form/session-form.component';
import { SessionListComponent } from './features/sessions/session-list/session-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [SessionListComponent, SessionFormComponent],
})
export class AppComponent {
  private readonly sessionsService = inject(SessionsService);
  private readonly draftService = inject(SessionDraftService);

  title = 'Conference Planner';
  state = this.sessionsService.state;
  hasDraft = this.draftService.hasDraft;
}

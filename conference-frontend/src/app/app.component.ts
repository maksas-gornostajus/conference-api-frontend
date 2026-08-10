import { Component, inject } from '@angular/core';
import { SessionCreate } from './core/models/session.model';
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

  title = 'Conference Planner';
  state = this.sessionsService.state;

  addSession(draft: SessionCreate) {
    this.sessionsService.addSession(draft);
  }
}

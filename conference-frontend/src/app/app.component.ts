import { Component, OnInit, inject } from '@angular/core';
import { SessionsService } from './core/services/sessions.service';
import { SessionFormComponent } from './features/sessions/session-form/session-form.component';
import { SessionListComponent } from './features/sessions/session-list/session-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [SessionListComponent, SessionFormComponent],
})
export class AppComponent implements OnInit {
  private readonly sessionsService = inject(SessionsService);

  title = 'Conference Planner';
  state = this.sessionsService.state;

  ngOnInit() {
    this.loadSessions();
  }

  loadSessions() {
    this.sessionsService.loadSessions();
  }
}

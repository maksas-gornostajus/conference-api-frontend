import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionsService } from '../services/sessions.service';
import { SessionListComponent } from '../session-list/session-list.component';

@Component({
  selector: 'app-session-list-page',
  templateUrl: './session-list-page.component.html',
  imports: [RouterLink, SessionListComponent],
})
export class SessionListPageComponent implements OnInit {
  private readonly sessionsService = inject(SessionsService);

  readonly state = this.sessionsService.state;

  ngOnInit() {
    this.loadSessions();
  }

  loadSessions() {
    this.sessionsService.loadSessions();
  }
}

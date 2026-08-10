import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionsService } from '../sessions.service';
import { SessionList } from '../session-list/session-list';

@Component({
  selector: 'app-session-list-page',
  templateUrl: './session-list-page.html',
  imports: [RouterLink, SessionList],
})
export class SessionListPage implements OnInit {
  private readonly sessionsService = inject(SessionsService);

  readonly state = this.sessionsService.state;

  ngOnInit() {
    this.loadSessions();
  }

  loadSessions() {
    this.sessionsService.loadSessions();
  }
}

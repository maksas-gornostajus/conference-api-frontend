import { Component, input } from '@angular/core';
import { SessionResponse } from '../session';
import { SessionCard } from '../session-card/session-card';

@Component({
  selector: 'app-session-list',
  templateUrl: './session-list.html',
  imports: [SessionCard],
})
export class SessionList {
  sessions = input.required<SessionResponse[]>();
}

import { Component, input } from '@angular/core';
import { SessionResponse } from '../../../core/models/session.model';

@Component({
  selector: 'app-session-list',
  templateUrl: './session-list.component.html',
})
export class SessionListComponent {
  sessions = input.required<SessionResponse[]>();
}

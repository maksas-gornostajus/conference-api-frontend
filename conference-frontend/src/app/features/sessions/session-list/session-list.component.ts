import { Component, input } from '@angular/core';
import { SessionResponse } from '../../../core/models/session.model';
import { SessionCardComponent } from '../session-card/session-card.component';

@Component({
  selector: 'app-session-list',
  templateUrl: './session-list.component.html',
  imports: [SessionCardComponent],
})
export class SessionListComponent {
  sessions = input.required<SessionResponse[]>();
}

import { Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { SessionResponse } from '../../../core/models/session.model';
import { SessionCardComponent } from '../session-card/session-card.component';

@Component({
  selector: 'app-session-list',
  templateUrl: './session-list.component.html',
  imports: [NgTemplateOutlet, SessionCardComponent],
})
export class SessionListComponent {
  sessions = input.required<SessionResponse[]>();
}

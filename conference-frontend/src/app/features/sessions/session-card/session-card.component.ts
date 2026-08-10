import { Component, TemplateRef, computed, input } from '@angular/core';
import { DatePipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { SessionResponse } from '../../../core/models/session.model';

@Component({
  selector: 'app-session-card',
  templateUrl: './session-card.component.html',
  styles: ['.muted { opacity: 0.5; }'],
  imports: [DatePipe, NgClass, NgTemplateOutlet],
})
export class SessionCardComponent {
  session = input.required<SessionResponse>();
  emptyMessage = input.required<TemplateRef<{ $implicit: string }>>();

  hasScheduledTime = computed(() => {
    const session = this.session();
    return session.startTime !== null && session.endTime !== null;
  });
}

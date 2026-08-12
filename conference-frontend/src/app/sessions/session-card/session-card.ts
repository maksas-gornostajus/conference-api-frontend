import { Component, computed, input } from '@angular/core';
import { DatePipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SessionResponse } from '../session';
import { ReadableDurationPipe } from '../../readable-duration-pipe';

@Component({
  selector: 'app-session-card',
  templateUrl: './session-card.html',
  styles: ['.muted { opacity: 0.5; }'],
  imports: [DatePipe, NgClass, NgTemplateOutlet, RouterLink, ReadableDurationPipe],
})
export class SessionCard {
  session = input.required<SessionResponse>();

  hasScheduledTime = computed(() => {
    const session = this.session();
    const hasStart = session.startTime !== null;
    const hasEnd = session.endTime !== null;
    return hasStart && hasEnd;
  });
}

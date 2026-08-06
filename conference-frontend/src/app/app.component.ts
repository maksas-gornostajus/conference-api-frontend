import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SessionCreate, SessionResponse} from './core/models/session.model';
import { mockSessions, mockTracks } from './core/mock/mock-data';
import { SessionListState } from './core/models/ui-state.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [FormsModule],
})
export class AppComponent {
  title = 'Conference Planner';
  state:  SessionListState = { status: 'loaded', sessions: mockSessions};
  draft: SessionCreate = { title: ''};
  addSession(form: NgForm) {
    if (this.state.status !== 'loaded') {
      return;
    }

    const nauja: SessionResponse = {
      id: this.state.sessions.length + 1,
      title: this.draft.title,
      abstract: this.draft.abstract ?? null,
      startTime: this.draft.startTime ?? null,
      endTime: this.draft.endTime ?? null,
      duration: '00:45:00',
      trackId: null,
      track:mockTracks[0],
      speakers: [],
    };
    this.state.sessions.push(nauja);
    form.resetForm({ title: '' });
  }
}

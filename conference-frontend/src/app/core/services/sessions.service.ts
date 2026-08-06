import { Injectable, signal } from '@angular/core';
import { mockSessions, mockTracks } from '../mock/mock-data';
import { SessionCreate, SessionResponse } from '../models/session.model';
import { SessionListState } from '../models/ui-state.model';

@Injectable({ providedIn: 'root' })
export class SessionsService {
  private readonly writableState = signal<SessionListState>({
    status: 'loaded',
    sessions: mockSessions,
  });

  readonly state = this.writableState.asReadonly();

  addSession(draft: SessionCreate) {
    const currentState = this.writableState();

    if (currentState.status !== 'loaded') {
      return;
    }

    const createdSession = this.buildSessionFrom(draft, currentState.sessions.length + 1);
    this.writableState.set({
      status: 'loaded',
      sessions: [...currentState.sessions, createdSession],
    });
  }

  private buildSessionFrom(draft: SessionCreate, id: number): SessionResponse {
    return {
      id,
      title: draft.title,
      abstract: draft.abstract ?? null,
      startTime: draft.startTime ?? null,
      endTime: draft.endTime ?? null,
      duration: '00:45:00',
      trackId: null,
      track: mockTracks[0],
      speakers: [],
    };
  }
}

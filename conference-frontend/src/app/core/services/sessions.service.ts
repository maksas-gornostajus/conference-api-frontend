import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { AppError } from '../models/app-error.model';
import { SessionCreate, SessionResponse } from '../models/session.model';
import { SessionListState } from '../models/ui-state.model';
import { ConferenceApiService } from './conference-api.service';

@Injectable({ providedIn: 'root' })
export class SessionsService {
  private readonly api = inject(ConferenceApiService);
  private readonly writableState = signal<SessionListState>({ status: 'loading' });

  readonly state = this.writableState.asReadonly();

  loadSessions() {
    this.writableState.set({ status: 'loading' });
    this.api.getSessions().subscribe({
      next: sessions => this.writableState.set(this.toListState(sessions)),
      error: (error: AppError) => this.writableState.set({ status: 'error', message: error.message }),
    });
  }

  createSession(draft: SessionCreate): Observable<SessionResponse> {
    return this.api.createSession(draft);
  }

  private toListState(sessions: SessionResponse[]): SessionListState {
    if (sessions.length === 0) {
      return { status: 'empty' };
    }
    return { status: 'loaded', sessions };
  }
}

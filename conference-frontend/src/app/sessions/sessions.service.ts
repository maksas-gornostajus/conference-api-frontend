import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { AppError } from '../app-error';
import { SessionCreate, SessionResponse } from './session';
import { SessionListState } from './ui-state';
import { ConferenceApiService } from './conference-api.service';

@Injectable({ providedIn: 'root' })
export class SessionsService {
  private readonly api = inject(ConferenceApiService);
  private readonly writableState = signal<SessionListState>({ status: 'loading' });

  readonly state = this.writableState.asReadonly();

  loadSessions() {
    this.writableState.set({ status: 'loading' });
    this.api.getSessions().subscribe({
      next: (sessions) => this.writableState.set(this.toListState(sessions)),
      error: (error: AppError) => this.writableState.set({ status: 'error', message: error.message }),
    });
  }

  createSession(draft: SessionCreate): Observable<SessionResponse> {
    return this.api.createSession(draft);
  }

  getSessionById(id: number): Observable<SessionResponse> {
    return this.api.getSessionById(id);
  }

  sessionExists(id: number): Observable<boolean> {
    return this.api.getSessionById(id).pipe(
      map(() => true),
      catchError(() => of(false)),
    );
  }

  private toListState(sessions: SessionResponse[]): SessionListState {
    const hasNoSessions = sessions.length === 0;
    if (hasNoSessions) {
      return { status: 'empty' };
    }
    return { status: 'loaded', sessions };
  }
}

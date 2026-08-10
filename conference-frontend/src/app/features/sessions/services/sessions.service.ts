import { Injectable, inject, signal } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { AppError } from '../../../core/models/app-error.model';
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
      next: (sessions) => {
        const newState = this.toListState(sessions);
        this.writableState.set(newState);
      },
      error: (error: AppError) => {
        this.writableState.set({ status: 'error', message: error.message });
      },
    });
  }

  createSession(draft: SessionCreate): Observable<SessionResponse> {
    return this.api.createSession(draft);
  }

  getSessionById(id: number): Observable<SessionResponse> {
    return this.api.getSessionById(id);
  }

  async sessionExists(id: number): Promise<boolean> {
    try {
      await firstValueFrom(this.api.getSessionById(id));
      return true;
    } catch {
      return false;
    }
  }

  private toListState(sessions: SessionResponse[]): SessionListState {
    const hasNoSessions = sessions.length === 0;
    if (hasNoSessions) {
      return { status: 'empty' };
    }
    return { status: 'loaded', sessions };
  }
}

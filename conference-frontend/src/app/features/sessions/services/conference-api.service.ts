import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { SessionCreate, SessionResponse } from '../models/session.model';

@Injectable({ providedIn: 'root' })
export class ConferenceApiService {
  private readonly http = inject(HttpClient);
  private readonly sessionsUrl = `${environment.apiBaseUrl}/api/sessions`;

  getSessions(): Observable<SessionResponse[]> {
    return this.http.get<SessionResponse[]>(this.sessionsUrl);
  }

  getSessionById(id: number): Observable<SessionResponse> {
    return this.http.get<SessionResponse>(`${this.sessionsUrl}/${id}`);
  }

  createSession(session: SessionCreate): Observable<SessionResponse> {
    return this.http.post<SessionResponse>(this.sessionsUrl, session);
  }
}

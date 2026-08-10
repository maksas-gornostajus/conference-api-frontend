import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AppError } from '../../../core/models/app-error.model';
import { SessionDetailState } from '../models/ui-state.model';
import { SessionsService } from '../services/sessions.service';
import { ReadableDurationPipe } from '../../../shared/readable-duration.pipe';

@Component({
  selector: 'app-session-detail-page',
  templateUrl: './session-detail-page.component.html',
  imports: [DatePipe, ReadableDurationPipe],
})
export class SessionDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessionsService = inject(SessionsService);

  readonly state = signal<SessionDetailState>({ status: 'loading' });

  ngOnInit() {
    const urlParams = this.route.snapshot.paramMap;
    const idFromUrl = urlParams.get('id');
    const id = Number(idFromUrl);
    this.loadSession(id);
  }

  loadSession(id: number) {
    this.sessionsService.getSessionById(id).subscribe({
      next: (session) => this.state.set({ status: 'loaded', session }),
      error: (error: AppError) => this.state.set({ status: 'error', message: error.message }),
    });
  }

  goBackToList() {
    this.router.navigate(['/sessions']);
  }
}

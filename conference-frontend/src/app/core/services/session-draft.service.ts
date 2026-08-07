import { Injectable, computed, signal } from '@angular/core';
import { SessionCreate } from '../models/session.model';

const emptyDraft: SessionCreate = { title: '' };

@Injectable({ providedIn: 'root' })
export class SessionDraftService {
  private readonly writableDraft = signal<SessionCreate>(emptyDraft);

  readonly draft = this.writableDraft.asReadonly();
  readonly hasDraft = computed(() => this.draft().title.trim() !== '');

  updateTitle(title: string) {
    this.writableDraft.set({ ...this.draft(), title });
  }

  reset() {
    this.writableDraft.set(emptyDraft);
  }
}

import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SessionDraftService } from '../../../core/services/session-draft.service';
import { SessionsService } from '../../../core/services/sessions.service';

@Component({
  selector: 'app-session-form',
  templateUrl: './session-form.component.html',
  imports: [FormsModule],
})
export class SessionFormComponent {
  private readonly draftService = inject(SessionDraftService);
  private readonly sessionsService = inject(SessionsService);

  draft = this.draftService.draft;

  updateTitle(title: string) {
    this.draftService.updateTitle(title);
  }

  submit(form: NgForm) {
    this.sessionsService.addSession(this.draft());
    this.draftService.reset();
    form.resetForm({ title: '' });
  }
}

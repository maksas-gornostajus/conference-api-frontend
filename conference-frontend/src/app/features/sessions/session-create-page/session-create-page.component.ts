import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SessionFormComponent } from '../session-form/session-form.component';

@Component({
  selector: 'app-session-create-page',
  templateUrl: './session-create-page.component.html',
  imports: [RouterLink, SessionFormComponent],
})
export class SessionCreatePageComponent {
  private readonly router = inject(Router);

  onSessionCreated() {
    this.router.navigate(['/sessions']);
  }
}

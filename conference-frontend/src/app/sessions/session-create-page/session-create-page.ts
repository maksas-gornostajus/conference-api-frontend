import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SessionForm } from '../session-form/session-form';

@Component({
  selector: 'app-session-create-page',
  templateUrl: './session-create-page.html',
  imports: [RouterLink, SessionForm],
})
export class SessionCreatePage {
  private readonly router = inject(Router);

  onSessionCreated() {
    this.router.navigate(['/sessions']);
  }
}

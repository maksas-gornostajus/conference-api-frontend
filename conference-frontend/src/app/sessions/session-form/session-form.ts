import { Component, inject, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppError } from '../../app-error';
import { SessionsService } from '../sessions.service';

@Component({
  selector: 'app-session-form',
  templateUrl: './session-form.html',
  imports: [ReactiveFormsModule],
})
export class SessionForm {
  private readonly sessionsService = inject(SessionsService);

  readonly form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    abstract: new FormControl('', { nonNullable: true }),
  });

  readonly submitting = signal(false);
  readonly generalError = signal<string | null>(null);

  readonly created = output();

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.generalError.set(null);

    const draft = this.form.getRawValue();
    this.sessionsService.createSession(draft).subscribe({
      next: () => this.handleSuccess(),
      error: (error: AppError) => this.handleError(error),
    });
  }

  private handleSuccess() {
    this.submitting.set(false);
    this.form.reset();
    this.created.emit();
  }

  private handleError(error: AppError) {
    this.submitting.set(false);
    this.generalError.set(error.message);

    const titleError = error.fieldErrors['title'];
    if (titleError) {
      this.form.controls.title.setErrors({ server: titleError });
    }

    const abstractError = error.fieldErrors['abstract'];
    if (abstractError) {
      this.form.controls.abstract.setErrors({ server: abstractError });
    }
  }
}

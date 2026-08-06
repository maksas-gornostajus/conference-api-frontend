import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SessionCreate} from '../../../core/models/session.model';

@Component({
  selector: 'app-session-form',
  templateUrl: './session-form.component.html',
  imports: [FormsModule],
})
export class SessionFormComponent {
  draft: SessionCreate = { title: ''};
  create = output<SessionCreate>();

  submit(form: NgForm) {
    this.create.emit(this.draft);
    form.resetForm({ title: '' });
  }
  
}

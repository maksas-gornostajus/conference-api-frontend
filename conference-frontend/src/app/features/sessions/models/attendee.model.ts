import { Session } from './session.model';

export interface Attendee {
  readonly id: number;
  firstName: string | null;
  lastName: string | null;
  userName: string | null;
  emailAddress: string | null; // kinda useless, nes attendee api post neatiduoda email. tai is esmes email visada null ;D. API -> Infrastructure -> EntityExtensions.cs -> MapAttendeeResponse()
}

export interface AttendeeResponse extends Attendee {
  sessions: Session[];
}

export interface AttendeeCreate {
  firstName: string;
  lastName: string;
  userName: string;
  emailAddress?: string;
}

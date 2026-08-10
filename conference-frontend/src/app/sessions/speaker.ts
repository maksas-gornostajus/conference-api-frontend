import { Session } from './session';

export interface Speaker {
  readonly id: number;
  name: string | null;
  bio: string | null;
  webSite: string | null;
}

export interface SpeakerResponse extends Speaker {
  readonly sessions: Session[];
}

import { SessionResponse } from './session.model';

export type SessionListState =
  | { status: 'empty' }
  | { status: 'loading' }
  | { status: 'loaded'; sessions: SessionResponse[] }
  | { status: 'error'; message: string };

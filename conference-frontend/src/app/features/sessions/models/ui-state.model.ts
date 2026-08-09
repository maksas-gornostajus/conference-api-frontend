import { SessionResponse } from './session.model';

export type SessionListState =
  | { status: 'empty' }
  | { status: 'loading' }
  | { status: 'loaded'; sessions: SessionResponse[] }
  | { status: 'error'; message: string };

export type SessionDetailState =
  | { status: 'loading' }
  | { status: 'loaded'; session: SessionResponse }
  | { status: 'error'; message: string };

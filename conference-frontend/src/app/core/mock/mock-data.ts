import { SessionResponse } from '../models/session.model';
import { Speaker } from '../models/speaker.model';
import { Track } from '../models/track.model';

export const mockSpeakers: Speaker[] = [
  { id: 3, name: 'Labukas', bio: 'All good', webSite: 'www.maxima.lt' }
];

export const mockTracks: Track[] = [
  { id: 5, name: 'Sveikas' },
  { id: 6, name: 'Backend' }
];

export const mockSessions: SessionResponse[] = [
  {
    id: 1,
    title: 'Sesija pirma',
    abstract: 'bla bla bla',
    startTime: '2026-08-10T09:00:00+00:00',
    endTime: '2026-08-10T09:45:00+00:00',
    duration: '00:45:00',
    trackId: 5,
    track: mockTracks[0],
    speakers: mockSpeakers
  },
  {
    id: 2,
    title: 'Sesija antra',
    abstract: null,
    startTime: null,
    endTime: null,
    duration: '00:00:00',
    trackId: null,
    track: mockTracks[1],
    speakers: []
  }
];

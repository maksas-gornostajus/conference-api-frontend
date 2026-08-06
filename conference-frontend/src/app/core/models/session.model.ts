import {Track} from "./track.model";
import {Speaker} from "./speaker.model";

export interface Session {
    readonly id: number;
    title: string | null;
    abstract: string | null;
    startTime: string | null;
    endTime: string | null;
    readonly duration: string;
    trackId: number | null;
}

export interface SessionResponse extends Session {
    track: Track;
    speakers: Speaker[];
}

export interface SessionCreate {
    title: string;
    abstract?: string;
    startTime?: string;
    endTime?: string;
    trackId?: number;
}
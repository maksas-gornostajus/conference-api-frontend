import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'readableDuration' })
export class ReadableDurationPipe implements PipeTransform {
  transform(duration: string): string {
    const parts = duration.split(':');
    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);

    if (hours === 0) {
      return `${minutes} min`;
    }
    return `${hours} h ${minutes} min`;
  }
}

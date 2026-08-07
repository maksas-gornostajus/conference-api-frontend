import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'readableDuration' })
export class ReadableDurationPipe implements PipeTransform {
  transform(duration: string): string {
    const [hours, minutes] = duration.split(':').map(Number);

    if (hours === 0) {
      return `${minutes} min`;
    }
    return `${hours} h ${minutes} min`;
  }
}

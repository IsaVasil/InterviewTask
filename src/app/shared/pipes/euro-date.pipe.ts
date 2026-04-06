import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'euroDate',
  standalone: true
})
export class EuroDatePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) {
      return '';
    }

    const [year, month, day] = value.split('-');

    if (!year || !month || !day) {
      return value;
    }

    return `${day}.${month}.${year}`;
  }
}

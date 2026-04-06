import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'amountFormat',
  standalone: true
})
export class AmountFormatPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return '0.00 BGN';
    }

    const fixedValue = value.toFixed(2);
    const [wholePart, decimalPart] = fixedValue.split('.');
    const formattedWholePart = wholePart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    return `${formattedWholePart}.${decimalPart} BGN`;
  }
}

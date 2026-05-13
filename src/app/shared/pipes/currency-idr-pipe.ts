import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyIdr',
})
export class CurrencyIdrPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}

import { Pipe, PipeTransform } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Pipe({ name: 'currencyIdr', standalone: true })
export class CurrencyIdrPipe implements PipeTransform {
  private currencyPipe = new CurrencyPipe('id-ID');

  transform(value: number): string | null {
    return this.currencyPipe.transform(value, 'IDR', 'symbol', '1.2-2', 'id-ID');
  }
}
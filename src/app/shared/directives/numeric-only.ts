import { Directive } from '@angular/core';

@Directive({
  selector: '[appNumericOnly]',
})
export class NumericOnly {
  constructor() {}
}

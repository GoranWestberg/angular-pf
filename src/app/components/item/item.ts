import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-item',
  imports: [],
  templateUrl: './item.html',
  styleUrl: './item.css'
})
export class Item {
  @Input() title = ""
  @Input() description = ""
  @Input() category = ""
  @Input() price = 0
  @Input() image = ""

  public formatMoney(
    amount: number,
    currencyCode: string = 'USD',
    locale: string = 'en-US'
  ): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
    }).format(amount);
  }
}

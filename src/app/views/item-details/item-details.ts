import { Component, Input } from '@angular/core';
import { ItemModel, ItemService } from '../items/items.service';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-item-details',
  imports: [],
  templateUrl: './item-details.html',
  styleUrl: './item-details.css'
})
export class ItemDetails {
  item: ItemModel | undefined;
  isLoading = true;

  constructor(private itemRoute : ActivatedRoute, private service : ItemService) { }

  async ngOnInit() : Promise<void> {
    // Obtengo el ID enviado como request param de la ruta
    const itemId = Number(this.itemRoute.snapshot.paramMap.get("id"));
    try {
      const items = await firstValueFrom(this.service.getItems());
      this.item = items.find(item => item.id === itemId)
    } catch {
      console.log("There was an error while fetching info about product with ID " + itemId);
    } finally {
      this.isLoading = false;
    }

  }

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

import { Component } from '@angular/core';
import { Item } from '../../components/item/item';
import { ItemModel, ItemService } from './items.service';
import { firstValueFrom } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-items',
  imports: [Item, RouterLink],
  templateUrl: './items.html',
  styleUrl: './items.css'
})
export class Items {
  // items = [
  //   {
  //     id: 1,
  //     title: "Auriculares Bluetooth",
  //     category: "Electrónica",
  //     description: "Auriculares inalámbricos con cancelación de ruido y micrófono integrado.",
  //     price: 45000
  //   },
  //   {
  //     id: 2,
  //     title: "Cafetera Express",
  //     category: "Electrodomésticos",
  //     description: "Cafetera automática con molinillo integrado y vaporizador de leche.",
  //     price: 120000
  //   },
  //   {
  //     id: 3,
  //     title: "Zapatillas Running",
  //     category: "Indumentaria",
  //     description: "Zapatillas deportivas con suela amortiguada y diseño transpirable.",
  //     price: 80000
  //   },
  //   {
  //   id: 4,
  //   title: "Silla Gamer",
  //   category: "Muebles",
  //   description: "Silla ergonómica reclinable con soporte lumbar y reposabrazos ajustables.",
  //   price: 95000
  //   },
  //   {
  //     id: 5,
  //     title: "Smartwatch",
  //     category: "Tecnología",
  //     description: "Reloj inteligente con monitoreo de frecuencia cardíaca y GPS.",
  //     price: 70000
  //   }
  // ]

  items : ItemModel[] = [];
  loading = true;

  constructor(private service : ItemService) { }

  async ngOnInit() : Promise<void> {
    try {
      const data = await firstValueFrom(this.service.getItems());
      this.items = data;
    } catch (exc) {
      console.log("Error fetching items: " + exc);
    } finally {
      this.loading = false;
    }
  }
}

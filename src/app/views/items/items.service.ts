import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface ItemModel {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

@Injectable({providedIn: "root"})

export class ItemService {

    private url = "https://fakestoreapi.com/products";

    constructor(private client : HttpClient) { }

    getItems() : Observable<ItemModel[]> {
        return this.client.get<ItemModel[]>(this.url);
    }

}
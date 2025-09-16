import { Routes } from '@angular/router';
import { Home } from './views/home/home';
import { Items } from './views/items/items';
import { ItemDetails } from './views/item-details/item-details';
import { Contact } from './views/contact/contact';

export const routes: Routes = [
    {
        path: "",
        component: Home,
        title: "Inicio",
    },
    {
        path: "items",
        component: Items,
        title: "Productos"
    },
    {
        path: "contact",
        component: Contact,
        title: "Contacto"
    },
    {
        path: "itemDetails/:id",
        component: ItemDetails
    },
    { // Redirige al usuario al home al caer en una ruta inválida
        path: '**',
        redirectTo: ''
    }
];

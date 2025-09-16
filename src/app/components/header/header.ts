import { Component } from '@angular/core';
import { routes } from '../../app.routes'
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  public navRoutes = routes.filter(r => !!r.title);
}

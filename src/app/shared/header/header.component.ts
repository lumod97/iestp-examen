import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isMenuOpen = false;

  links = [
    { name: 'Inicio', route: '/' },
    { name: 'Oferta Académica', route: '/oferta' },
    { name: 'Noticias', route: '/noticias' },
    { name: 'Servicios', route: '/servicios' },
    { name: 'Contacto', route: '/contacto' }
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
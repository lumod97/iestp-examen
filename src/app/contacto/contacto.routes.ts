import { Routes } from '@angular/router';
import { ContactoComponent } from './pages/contacto/contacto.component';

export const CONTACTO_ROUTES: Routes = [
  { 
    path: '', 
    component: ContactoComponent,
    title: 'Contacto y Ubicación'
  }
];
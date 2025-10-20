import { Routes } from '@angular/router';

import { HomeComponent } from '../app/home/home.component'; 

export const routes: Routes = [
  { 
    path: '', 
    component: HomeComponent,
    title: 'IESTP Quiñones - Inicio' 
  },
  { 
    path: 'oferta', 
    loadChildren: () => import('./oferta-academica/oferta-academica.routes').then(m => m.OFERTA_ROUTES),
    title: 'Oferta Académica'
  },
  { 
    path: 'noticias', 
    loadChildren: () => import('../app/noticias/noticias.routes').then(m => m.NOTICIAS_ROUTES),
    title: 'Noticias Institucionales'
  },
  { 
    path: 'servicios',
    loadChildren: () => import('../app/servicios/servicios.routes').then(m => m.SERVICIOS_ROUTES),
    title: 'Servicios a la Comunidad'
  },
  { 
    path: 'contacto',
    loadChildren: () => import('../app/contacto/contacto.routes').then(m => m.CONTACTO_ROUTES),
    title: 'Contacto y Ubicación'
  },

  { 
    path: '**',
    redirectTo: '', 
    title: 'Página no encontrada' 
  } 
];
import { Routes } from '@angular/router';
import { OfertaListComponent } from './pages/oferta-list/oferta-list.component';
import { CarreraDetailComponent } from './pages/carrera-detail/carrera-detail.component';

export const OFERTA_ROUTES: Routes = [
  { 
    path: '', 
    component: OfertaListComponent,
    title: 'Listado de Carreras'
  },
  { 
    path: ':id',
    component: CarreraDetailComponent,
    title: 'Detalle de Carrera'
  }
];
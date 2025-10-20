import { Routes } from '@angular/router';
import { NoticiasListComponent } from './pages/noticias-list/noticias-list.component';
import { NoticiaDetailComponent } from './pages/noticia-detail/noticia-detail.component';

export const NOTICIAS_ROUTES: Routes = [
  { 
    path: '', 
    component: NoticiasListComponent 
  },
  { 
    path: ':id',
    component: NoticiaDetailComponent 
  }
];
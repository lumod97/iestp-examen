import { Component, OnInit, inject } from '@angular/core';
import { NoticiasService, Noticia } from '../../services/noticias.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-noticias-list',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './noticias-list.component.html',
  styleUrl: './noticias-list.component.scss'
})
export class NoticiasListComponent implements OnInit {
  noticias: Noticia[] = [];
  isLoading = true;
  private noticiasService = inject(NoticiasService);

  ngOnInit(): void {
    this.noticiasService.getNoticias().subscribe({
      next: (data) => {
        this.noticias = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al cargar noticias:', err);
        this.isLoading = false;
      }
    });
  }
}
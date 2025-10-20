import { Component, OnInit, inject } from '@angular/core';
import { OfertaService, Carrera } from '../../services/oferta.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-oferta-list',
  standalone: true,
  imports: [RouterModule, CommonModule], 
  templateUrl: './oferta-list.component.html', 
  styleUrl: './oferta-list.component.scss'
})
export class OfertaListComponent implements OnInit {
  carreras: Carrera[] = [];
  isLoading = true;
  
  private ofertaService = inject(OfertaService);

  ngOnInit(): void {
    this.ofertaService.getCarreras().pipe(
      catchError(error => {
        console.error('Error al cargar la oferta académica desde el backend:', error);
        return of([]); 
      })
    ).subscribe({
      next: (data) => {
        this.carreras = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
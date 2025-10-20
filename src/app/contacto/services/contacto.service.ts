import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MensajeContacto {
  nombre: string;
  correo: string;
  asunto: string;
  mensaje: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactoService {
  private apiUrl = 'http://localhost:8080/api/contacto'; 
  private http = inject(HttpClient);

  enviarMensaje(mensaje: MensajeContacto): Observable<any> {
    return this.http.post<any>(this.apiUrl, mensaje);
  }
}
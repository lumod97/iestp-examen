import { Component, inject } from '@angular/core';
import { ContactoService, MensajeContacto } from '../../services/contacto.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [RouterModule, CommonModule, ReactiveFormsModule], 
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss'
})
export class ContactoComponent {
  private contactoService = inject(ContactoService);
  private fb = inject(FormBuilder);

  contactoForm: FormGroup;
  enviando = false;
  envioExitoso = false;
  envioError = false;

  constructor() {
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      asunto: ['', [Validators.required]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit() {
    this.enviando = true;
    this.envioExitoso = false;
    this.envioError = false;

    if (this.contactoForm.valid) {
      const mensaje: MensajeContacto = this.contactoForm.value;

      this.contactoService.enviarMensaje(mensaje).subscribe({
        next: () => {
          this.enviando = false;
          this.envioExitoso = true;
          this.contactoForm.reset();
        },
        error: (err) => {
          this.enviando = false;
          this.envioError = true;
          console.error('Error al enviar el mensaje:', err);
        }
      });
    } else {
      this.enviando = false;
      this.contactoForm.markAllAsTouched(); 
    }
  }
}
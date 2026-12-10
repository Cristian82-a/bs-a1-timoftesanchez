import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-inscripcion',
  imports: [FormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.css',
})
export class Inscripcion {
  deportes = ['Fútbol', 'Baloncesto', 'Natación', 'Pádel'];

  datos = {
    nombre: '',
    email: '',
    edad: null as number | null,
    deporte: '',
    acepto: false,
  };

  enviadoPor = signal('');

  enviar(formulario: NgForm) {
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }

    this.enviadoPor.set(this.datos.nombre);
    formulario.resetForm({ nombre: '', email: '', edad: null, deporte: '', acepto: false });
  }
}
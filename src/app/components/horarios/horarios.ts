import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-horarios',
  templateUrl: './horarios.html',
  styleUrl: './horarios.css',
})
export class Horarios {
  filtros = ['Todos', 'Fútbol', 'Baloncesto', 'Natación', 'Pádel'];

  filtroActivo = signal('Todos');

  horarios = [
    { deporte: 'Fútbol', grupo: 'Benjamín', dias: 'Lunes y miércoles', hora: '17:00 - 18:30', lugar: 'Campo 1' },
    { deporte: 'Fútbol', grupo: 'Infantil', dias: 'Martes y jueves', hora: '18:30 - 20:00', lugar: 'Campo 1' },
    { deporte: 'Baloncesto', grupo: 'Alevín', dias: 'Lunes y miércoles', hora: '18:00 - 19:30', lugar: 'Pabellón' },
    { deporte: 'Baloncesto', grupo: 'Cadete', dias: 'Martes y viernes', hora: '19:30 - 21:00', lugar: 'Pabellón' },
    { deporte: 'Natación', grupo: 'Iniciación', dias: 'Martes y jueves', hora: '17:00 - 18:00', lugar: 'Piscina' },
    { deporte: 'Natación', grupo: 'Perfeccionamiento', dias: 'Lunes, miércoles y viernes', hora: '19:00 - 20:00', lugar: 'Piscina' },
    { deporte: 'Pádel', grupo: 'Principiantes', dias: 'Sábados', hora: '10:00 - 11:30', lugar: 'Pistas 1 y 2' },
    { deporte: 'Pádel', grupo: 'Nivel medio', dias: 'Sábados', hora: '11:30 - 13:00', lugar: 'Pistas 1 y 2' },
  ];

  horariosFiltrados = computed(() =>
    this.filtroActivo() === 'Todos'
      ? this.horarios
      : this.horarios.filter((h) => h.deporte === this.filtroActivo())
  );

  cambiarFiltro(filtro: string) {
    this.filtroActivo.set(filtro);
  }
}
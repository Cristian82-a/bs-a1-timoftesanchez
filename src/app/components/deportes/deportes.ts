import { Component } from '@angular/core';
import { TarjetaDeporte, Deporte } from '../tarjeta-deporte/tarjeta-deporte';

@Component({
  selector: 'app-deportes',
  imports: [TarjetaDeporte],
  templateUrl: './deportes.html',
  styleUrl: './deportes.css',
})
export class Deportes {
  deportes: Deporte[] = [
    {
      icono: '⚽',
      nombre: 'Fútbol',
      descripcion: 'Escuela de fútbol base y equipos federados en todas las categorías.',
      edades: '5 a 18 años',
      precio: 35,
      plazasLimitadas: false,
    },
    {
      icono: '🏀',
      nombre: 'Baloncesto',
      descripcion: 'Entrenamientos técnicos y competición en liga comarcal.',
      edades: '6 a 18 años',
      precio: 30,
      plazasLimitadas: false,
    },
    {
      icono: '🏊',
      nombre: 'Natación',
      descripcion: 'Cursos por niveles en piscina climatizada durante todo el año.',
      edades: 'Desde 4 años',
      precio: 40,
      plazasLimitadas: true,
    },
    {
      icono: '🎾',
      nombre: 'Pádel',
      descripcion: 'Clases en grupos reducidos para principiantes y nivel medio.',
      edades: 'Desde 10 años',
      precio: 45,
      plazasLimitadas: true,
    },
  ];
}
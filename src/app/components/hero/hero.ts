import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  diapositivas = [
    {
      imagen: 'https://placehold.co/1600x700/0d6efd/0d6efd',
      titulo: 'Bienvenido al CD Sierra Azul',
      texto: 'Más de 20 años formando deportistas en un ambiente familiar.',
    },
    {
      imagen: 'https://placehold.co/1600x700/198754/198754',
      titulo: 'Escuelas para todas las edades',
      texto: 'Fútbol, baloncesto, natación y pádel desde los 5 años.',
    },
    {
      imagen: 'https://placehold.co/1600x700/6f42c1/6f42c1',
      titulo: 'Instalaciones renovadas',
      texto: 'Piscina climatizada, pistas cubiertas y gimnasio.',
    },
  ];
}
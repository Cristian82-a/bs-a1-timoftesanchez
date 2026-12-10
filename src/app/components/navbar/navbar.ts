import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  enlaces = [
    { texto: 'Inicio', url: '#inicio' },
    { texto: 'Deportes', url: '#deportes' },
    { texto: 'Horarios', url: '#horarios' },
    { texto: 'Inscripción', url: '#inscripcion' },
    { texto: 'Contacto', url: '#contacto' },
  ];
}
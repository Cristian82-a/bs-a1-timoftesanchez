import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Deportes } from './components/deportes/deportes';
import { Horarios } from './components/horarios/horarios';
import { Inscripcion } from './components/inscripcion/inscripcion';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Deportes, Horarios, Inscripcion, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
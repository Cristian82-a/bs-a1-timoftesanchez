import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Deportes } from './components/deportes/deportes';
import { Horarios } from './components/horarios/horarios';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Deportes, Horarios],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
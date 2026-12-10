import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Deportes } from './components/deportes/deportes';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Deportes],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
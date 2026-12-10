import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  anio = new Date().getFullYear();

  redes = [
    { nombre: 'Instagram', url: 'https://www.instagram.com' },
    { nombre: 'Facebook', url: 'https://www.facebook.com' },
    { nombre: 'YouTube', url: 'https://www.youtube.com' },
  ];
}
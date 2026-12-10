import { Component, input } from '@angular/core';

export interface Deporte {
  icono: string;
  nombre: string;
  descripcion: string;
  edades: string;
  precio: number;
  plazasLimitadas: boolean;
}

@Component({
  selector: 'app-tarjeta-deporte',
  templateUrl: './tarjeta-deporte.html',
  styleUrl: './tarjeta-deporte.css',
})
export class TarjetaDeporte {
  deporte = input.required<Deporte>();
}
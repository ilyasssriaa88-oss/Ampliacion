import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TarjetaCategoria } from '../../shared/components/tarjeta-categoria/tarjeta-categoria';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TarjetaCategoria, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  categorias = [
  {
    nombre: 'Camisetas',
    imagen: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
  },
  {
    nombre: 'Sudaderas',
    imagen: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500'
  },
  {
    nombre: 'Pantalones',
    imagen: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500'
  },
  {
    nombre: 'Chaquetas',
    imagen: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'
  }
];

}
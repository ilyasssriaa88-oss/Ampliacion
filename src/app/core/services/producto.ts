import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Camiseta básica',
      precio: 19.99,
      categoria: 'Camisetas',
      imagen: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
      descripcion: 'Camiseta básica de algodón.',
      oferta: false
    },
    {
      id: 2,
      nombre: 'Sudadera Urban',
      precio: 34.99,
      categoria: 'Sudaderas',
      imagen: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600',
      descripcion: 'Sudadera cómoda de estilo urbano.',
      oferta: true
    },
    {
      id: 3,
      nombre: 'Pantalón vaquero',
      precio: 39.99,
      categoria: 'Pantalones',
      imagen: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600',
      descripcion: 'Pantalón vaquero moderno.',
      oferta: false
    },
    {
      id: 4,
      nombre: 'Chaqueta negra',
      precio: 49.99,
      categoria: 'Chaquetas',
      imagen: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
      descripcion: 'Chaqueta negra de estilo casual.',
      oferta: true
    }
  ];

  obtenerProductos(): Producto[] {
    return this.productos;
  }

  obtenerOfertas(): Producto[] {
    return this.productos.filter(producto => producto.oferta);
  }

  obtenerProductoPorId(id: number): Producto | undefined {
    return this.productos.find(producto => producto.id === id);
  }
}
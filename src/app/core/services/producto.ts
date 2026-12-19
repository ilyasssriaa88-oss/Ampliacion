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
    },
    {
      id: 5,
      nombre: 'Camiseta oversize',
      precio: 24.99,
      categoria: 'Camisetas',
      imagen: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600',
      descripcion: 'Camiseta oversize de estilo urbano.',
      oferta: false
    },
    {
      id: 6,
      nombre: 'Sudadera con capucha',
      precio: 42.99,
      categoria: 'Sudaderas',
      imagen: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600',
      descripcion: 'Sudadera con capucha y diseño moderno.',
      oferta: true
    },
    {
      id: 7,
      nombre: 'Pantalón cargo',
      precio: 44.99,
      categoria: 'Pantalones',
      imagen: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600',
      descripcion: 'Pantalón cargo de estilo streetwear.',
      oferta: false
    },
    {
      id: 8,
      nombre: 'Chaqueta vaquera',
      precio: 59.99,
      categoria: 'Chaquetas',
      imagen: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600',
      descripcion: 'Chaqueta vaquera para cualquier ocasión.',
      oferta: false
    },
    {
      id: 9,
      nombre: 'Zapatillas urbanas',
      precio: 69.99,
      categoria: 'Calzado',
      imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
      descripcion: 'Zapatillas deportivas de estilo urbano.',
      oferta: true
    },
    {
      id: 10,
      nombre: 'Gorra Street',
      precio: 16.99,
      categoria: 'Complementos',
      imagen: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600',
      descripcion: 'Gorra moderna para completar tu look.',
      oferta: false
    },
    {
      id: 11,
      nombre: 'Camisa casual',
      precio: 32.99,
      categoria: 'Camisas',
      imagen: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
      descripcion: 'Camisa casual elegante y cómoda.',
      oferta: false
    },
    {
      id: 12,
      nombre: 'Chaleco acolchado',
      precio: 54.99,
      categoria: 'Chaquetas',
      imagen: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600',
      descripcion: 'Chaleco acolchado para los días fríos.',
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
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../core/services/producto';
import { TarjetaProducto } from '../../shared/components/tarjeta-producto/tarjeta-producto';
import { Producto } from '../../core/interfaces/producto';

@Component({
  imports: [CommonModule, FormsModule, TarjetaProducto],
  selector: 'app-productos',
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {

  todosLosProductos: Producto[] = [];
  productos: Producto[] = [];

  busqueda: string = '';
  categoriaSeleccionada: string = '';
  precioMaximo: number | null = null;

  categorias: string[] = [];

  constructor(private productoService: ProductoService) {

    this.todosLosProductos = this.productoService.obtenerProductos();

    this.productos = [...this.todosLosProductos];

    this.categorias = [
      ...new Set(this.todosLosProductos.map(producto => producto.categoria))
    ];
  }

  filtrarProductos(): void {

    this.productos = this.todosLosProductos.filter(producto => {

      const coincideNombre = producto.nombre
        .toLowerCase()
        .includes(this.busqueda.toLowerCase());

      const coincideCategoria =
        this.categoriaSeleccionada === '' ||
        producto.categoria === this.categoriaSeleccionada;

      const coincidePrecio =
        this.precioMaximo === null ||
        producto.precio <= this.precioMaximo;

      return coincideNombre && coincideCategoria && coincidePrecio;

    });

  }

  limpiarFiltros(): void {

    this.busqueda = '';
    this.categoriaSeleccionada = '';
    this.precioMaximo = null;

    this.productos = [...this.todosLosProductos];

  }

}
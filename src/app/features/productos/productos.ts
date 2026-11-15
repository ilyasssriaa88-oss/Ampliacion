import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../core/services/producto';
import { TarjetaProducto } from '../../shared/components/tarjeta-producto/tarjeta-producto';
import { BotonComprar } from '../../shared/components/boton-comprar/boton-comprar';

@Component({
  imports: [CommonModule, TarjetaProducto, BotonComprar],
  selector: 'app-productos',
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {

  productos;

  constructor(private productoService: ProductoService) {
    this.productos = this.productoService.obtenerProductos();
  }

}
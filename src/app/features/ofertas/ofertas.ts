import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../core/services/producto';
import { TarjetaOferta } from '../../shared/components/tarjeta-oferta/tarjeta-oferta';

@Component({
  selector: 'app-ofertas',
  imports: [CommonModule, TarjetaOferta],
  templateUrl: './ofertas.html',
  styleUrl: './ofertas.css'
})
export class Ofertas {

  productos;

  constructor(private productoService: ProductoService) {
    this.productos = this.productoService.obtenerOfertas();
  }

}
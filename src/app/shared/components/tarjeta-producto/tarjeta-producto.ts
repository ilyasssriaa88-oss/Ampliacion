import { Component, Input } from '@angular/core';
import { Producto } from '../../../core/interfaces/producto';
import { BotonComprar } from '../boton-comprar/boton-comprar';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [BotonComprar],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css'
})
export class TarjetaProducto {

  @Input() producto!: Producto;

  avisarCompra() {
    alert('Has seleccionado: ' + this.producto.nombre);
  }

}
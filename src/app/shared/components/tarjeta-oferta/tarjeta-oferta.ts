import { Component, Input } from '@angular/core';
import { Producto } from '../../../core/interfaces/producto';

@Component({
  selector: 'app-tarjeta-oferta',
  imports: [],
  templateUrl: './tarjeta-oferta.html',
  styleUrl: './tarjeta-oferta.css'
})
export class TarjetaOferta {

  @Input() producto!: Producto;

}
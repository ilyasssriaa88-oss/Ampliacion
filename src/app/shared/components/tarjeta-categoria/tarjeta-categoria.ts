import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarjeta-categoria',
  imports: [],
  templateUrl: './tarjeta-categoria.html',
  styleUrl: './tarjeta-categoria.css'
})
export class TarjetaCategoria {

  @Input() nombre = '';
  @Input() imagen = '';

}
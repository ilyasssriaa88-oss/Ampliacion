import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-boton-comprar',
  imports: [],
  templateUrl: './boton-comprar.html',
  styleUrl: './boton-comprar.css'
})
export class BotonComprar {

  @Input() texto = 'COMPRAR';

  @Output() comprar = new EventEmitter<void>();

  realizarCompra() {
    this.comprar.emit();
  }

}
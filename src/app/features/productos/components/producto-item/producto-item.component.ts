import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../../../../core/models/producto';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe], //Transforms a number to a currency string
  selector: 'app-producto-item',
  styleUrl: './producto-item.component.scss',
  templateUrl: './producto-item.component.html',
})
export class ProductoItemComponent {
  @Input({required: true}) producto!: Producto;
  @Output() agregar = new EventEmitter<Producto>();

  //Le envía el producto entero al padre para que lo agregue a la lista
  alPulsarAgregar(){
    this.agregar.emit(this.producto);
  }
}

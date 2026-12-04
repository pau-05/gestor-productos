import { ChangeDetectorRef, Component, EventEmitter, inject, OnDestroy, OnInit, Output } from '@angular/core';
import { ProductosService } from '../../../../core/services/productos.service';
import { Subscription } from 'rxjs';
import { LineaProducto } from '../../../../core/models/linea-producto';
import { CurrencyPipe, JsonPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe, JsonPipe],
  selector: 'app-carrito',
  styleUrl: './carrito.component.scss',
  templateUrl: './carrito.component.html',
})
export class CarritoComponent implements OnInit, OnDestroy {

  @Output() eliminar = new EventEmitter<number>();
  private productoService = inject(ProductosService);
  listaProductos: LineaProducto[] = [];
  private cdr = inject(ChangeDetectorRef);

  //Guardamos la suscripción en una variable para poder cancelarla después
  private suscripcion?: Subscription;

  ngOnInit() {
  this.suscripcion = this.productoService.listaProductos.subscribe(valor => {
    this.listaProductos = valor;

    console.log('Recibidos:', valor.length);
    console.log('Guardados:', this.listaProductos.length);
    console.log('Servicio carrito:', this.productoService);

    this.cdr.markForCheck();
  });
}

  // Angular llama a este método justo antes de destruir el componente
  ngOnDestroy() {
    // El "?" evita error si por algún motivo nunca llegó a suscribirse
    this.suscripcion?.unsubscribe();
  }

  //Le envía el producto entero al padre para que lo agregue a la lista
  alPulsarEliminar(id: number) {
    this.eliminar.emit(id);
  }
}

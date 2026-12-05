import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ProductosService } from '../../../../core/services/productos.service';
import { Subscription } from 'rxjs';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-resumen',
  styleUrl: './resumen.component.scss',
  templateUrl: './resumen.component.html',
})
export class ResumenComponent implements OnInit, OnDestroy {
  private productoService = inject(ProductosService);
  totalArticulos: number = 0;
  totalPedido: number = 0;
  private cdr = inject(ChangeDetectorRef);

  //Guardamos la suscripción en una variable para poder cancelarla después
  private suscripcion = new Subscription();

  ngOnInit() {
    // subscribe devuelve un objeto Subscription: lo guardamos
    this.suscripcion.add(
      this.productoService.totalArticulos.subscribe(valor => {
        this.totalArticulos = valor;
        this.cdr.markForCheck();
      })
    );

    this.suscripcion.add(
      this.productoService.totalPrecio.subscribe(valor => {
        this.totalPedido = valor;
        this.cdr.markForCheck();
      })
    );

    this.cdr.markForCheck();
  }

  // Angular llama a este método justo antes de destruir el componente
  ngOnDestroy() {
    // El "?" evita error si por algún motivo nunca llegó a suscribirse
    this.suscripcion?.unsubscribe();
  }
}

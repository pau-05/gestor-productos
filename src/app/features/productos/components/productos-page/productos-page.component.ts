import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ProductoItemComponent } from '../producto-item/producto-item.component';
import { ProductosService } from '../../../../core/services/productos.service';
import { Producto } from '../../../../core/models/producto';
import { Subscription } from 'rxjs';
import { CarritoComponent } from '../carrito/carrito.component';
import { ResumenComponent } from '../resumen/resumen.component';

@Component({
  imports: [ProductoItemComponent, CarritoComponent, ResumenComponent],
  selector: 'app-productos-page',
  styleUrl: './productos-page.component.scss',
  templateUrl: './productos-page.component.html',
})
export class ProductosPageComponent implements OnInit, OnDestroy {

  private productoService = inject(ProductosService);
  productos: Producto[] = [];
  private cdr = inject(ChangeDetectorRef);

  //Guardamos la suscripción en una variable para poder cancelarla después
  private suscripcion?: Subscription;

  ngOnInit() {
    this.suscripcion = this.productoService.productos.subscribe(valor => {
      this.productos = valor;

      console.log('Productos asignados:', this.productos.length);

      this.cdr.markForCheck();
    });

    this.productoService.cargarProductos();
  }

  // Angular llama a este método justo antes de destruir el componente
  ngOnDestroy() {
    // El "?" evita error si por algún motivo nunca llegó a suscribirse
    this.suscripcion?.unsubscribe();
  }

  agregarProducto(producto: Producto) {
    console.log('producto recibido:', producto.id);
    this.productoService.agregar(producto);
  }

  eliminarProducto(id: number) {
    console.log('producto a eliminar:', id);
    this.productoService.eliminar(id);
  }
}

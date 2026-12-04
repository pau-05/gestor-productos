import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Producto } from '../models/producto';
import { LineaProducto } from '../models/linea-producto';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' }) // una única instancia compartida por toda la app
export class ProductosService {

    private http = inject(HttpClient);
    // Privado: solo este servicio puede emitir valores nuevos con next()
    private _productos = new BehaviorSubject<Producto[]>([]);
    private _listaProductos = new BehaviorSubject<LineaProducto[]>([]);


    // Público: los demás solo pueden suscribirse (asObservable oculta next())
    productos = this._productos.asObservable();
    listaProductos = this._listaProductos.asObservable();

    //Como son observables derivados, empiezan a funcionar cuando alguien se suscribe

    //Para calcular el total de productos es sumar cantidad
    //mientras que para calcular el precio final hay que sumar 
    // la multiplicación de cada producto con su cantidad

    totalPrecio = this.listaProductos.pipe(
        map(lista => lista.reduce((ac, l) => ac + l.cantidad * l.producto.precio, 0))
    );

    totalArticulos = this.listaProductos.pipe(
        map(lista => lista.reduce((ac, l) => ac + l.cantidad, 0))
    );

    //Trae los productos desde el JSON
    cargarProductos() {
        this.http.get<Producto[]>('assets/data/productos.json')
            .subscribe(lista => this._productos.next(lista));
    }

    //Agrega el producto a la lista, si se añade otra vez actualiza la cantidad:
    agregar(producto: Producto) {
        const actual = this._listaProductos.value;

        //Busco si ya hay una línea de este producto
        const lineaExistente = actual.find(l => l.producto.id === producto.id);

        if (lineaExistente) {
            //Sí hay: lista nueva en la que esa línea tiene una unidad más y el resto igual
            const nueva = actual.map(l =>
                l.producto.id === producto.id
                    ? { ...l, cantidad: l.cantidad + 1 } //-> si lo encuentra modifica la cantidad
                    : l //-> es de otro producto y lo deja como está
            );
            //Añado cantidad y la añado de nuevo a la lista
            this._listaProductos.next(nueva);
        } else {
            //Si no existe se añade con cantidad 1
            this._listaProductos.next([...actual, { producto, cantidad: 1 }]);
        }
    }

    //Elimina el producto de la lista:
    eliminar(id: number) {
        const actual = this._listaProductos.value;

        //Busco si existe la línea
        const lineaExistente = actual.find(l => l.producto.id === id);

        if (lineaExistente && lineaExistente.cantidad > 1) {
            //Sí hay: lista nueva en la que esa línea tiene una unidad menos y el resto igual
            const nueva = actual.map(l =>
                l.producto.id === id
                    ? { ...l, cantidad: l.cantidad - 1 } //-> si lo encuentra modifica la cantidad
                    : l //-> es de otro producto y lo deja como está
            );
            //Añado la nueva cantidad y lo añado de nuevo a la lista
            this._listaProductos.next(nueva);
        } else {
            //Si es el único producto se retira de la lista (creo una nueva sin el producto)
            //si no existe el producto, no se altera y copia exactamente la misma lista
            const nueva = actual.filter(l => l.producto.id !== id);
            this._listaProductos.next(nueva);
        }
    }
}
